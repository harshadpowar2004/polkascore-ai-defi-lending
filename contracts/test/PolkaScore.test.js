const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("PolkaScore Lending Protocol", function () {
  let mock;
  let lending;
  let owner;
  let user;
  let lowScoreUser;

  beforeEach(async function () {
    [owner, user, lowScoreUser] = await ethers.getSigners();

    // Deploy MockUSDC
    const MockUSDC = await ethers.getContractFactory("MockUSDC");
    mock = await MockUSDC.deploy();
    await mock.waitForDeployment();

    // Deploy Lending
    const Lending = await ethers.getContractFactory("PolkaScoreLending");
    lending = await Lending.deploy(await mock.getAddress());
    await lending.waitForDeployment();

    // Mint liquidity to owner
    await mock.mint(owner.address, ethers.parseUnits("100000", 18));

    // Deposit liquidity
    await mock.approve(await lending.getAddress(), ethers.parseUnits("50000", 18));
    await lending.depositLiquidity(ethers.parseUnits("50000", 18));

    // Give good credit score
    await lending.setCreditScore(user.address, 75);
  });

  it("Should allow liquidity deposit", async function () {
    const poolBalance = await mock.balanceOf(await lending.getAddress());

    expect(poolBalance).to.equal(
      ethers.parseUnits("50000", 18)
    );
  });

  it("Should allow borrowing for valid credit score", async function () {
    const lendingUser = lending.connect(user);

    await lendingUser.borrow(ethers.parseUnits("100", 18));

    const userBalance = await mock.balanceOf(user.address);

    expect(userBalance).to.equal(
      ethers.parseUnits("100", 18)
    );
  });

  it("Should allow repayment with interest", async function () {
    const lendingUser = lending.connect(user);

    await lendingUser.borrow(ethers.parseUnits("100", 18));

    // Mint extra tokens to cover interest
    await mock.mint(user.address, ethers.parseUnits("10", 18));

    await mock.connect(user).approve(
      await lending.getAddress(),
      ethers.parseUnits("108", 18)
    );

    await lendingUser.repay();

    const remainingDebt = await lending.userDebt(user.address);

    expect(remainingDebt).to.equal(0);
  });

  it("Should fail borrow for low credit score", async function () {
    const lendingLowUser = lending.connect(lowScoreUser);

    await expect(
      lendingLowUser.borrow(ethers.parseUnits("100", 18))
    ).to.be.revertedWith("Not eligible");
  });
});