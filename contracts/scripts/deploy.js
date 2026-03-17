const hre = require("hardhat");

async function main() {

  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying contracts with:", deployer.address);

  // Deploy MockUSDC
  const MockUSDC = await hre.ethers.getContractFactory("MockUSDC");
  const mockUSDC = await MockUSDC.deploy();
  await mockUSDC.waitForDeployment();

  const mockAddress = await mockUSDC.getAddress();
  console.log("MockUSDC deployed at:", mockAddress);

  // Deploy Lending Contract
  const Lending = await hre.ethers.getContractFactory("PolkaScoreLending");
  const lending = await Lending.deploy(mockAddress);
  await lending.waitForDeployment();

  const lendingAddress = await lending.getAddress();
  console.log("PolkaScoreLending deployed at:", lendingAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});