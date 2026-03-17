// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
}

contract PolkaScoreLending {

    IERC20 public token;
    address public owner;

    // Credit score stored on blockchain
    mapping(address => uint256) public creditScore;

    // User loan tracking
    mapping(address => uint256) public userDebt;

    constructor(address _token) {
        token = IERC20(_token);
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    // Deposit liquidity into lending pool
    function depositLiquidity(uint256 amount) external {
        token.transferFrom(msg.sender, address(this), amount);
    }

    // Backend stores AI credit score for user
    function setCreditScore(address user, uint256 score) external onlyOwner {
        creditScore[user] = score;
    }

    // Borrow loan if score is good
    function borrow(uint256 amount) external {

        require(creditScore[msg.sender] >= 60, "Low credit score");
        require(userDebt[msg.sender] == 0, "Existing loan");

        userDebt[msg.sender] = amount;

        token.transfer(msg.sender, amount);
    }

    // Repay loan with 8% interest
    function repay() external {

        uint256 debt = userDebt[msg.sender];
        require(debt > 0, "No debt");

        uint256 interest = (debt * 8) / 100;
        uint256 totalRepay = debt + interest;

        token.transferFrom(msg.sender, address(this), totalRepay);

        userDebt[msg.sender] = 0;
    }
}