// const express = require("express");
// const axios = require("axios");
// const cors = require("cors");
// const { ethers } = require("ethers");

// const contractABI = require("./abi/PolkaScoreLending.json").abi;

// const app = express();

// app.use(cors());
// app.use(express.json());

// const AI_API = "http://127.0.0.1:8000/predict";

// // Hardhat local network
// const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

// // Hardhat account private key
// const privateKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

// const wallet = new ethers.Wallet(privateKey, provider);

// const contractAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

// const lendingContract = new ethers.Contract(contractAddress, contractABI, wallet);


// // TEST ROUTE
// app.get("/", (req, res) => {
//   res.send("PolkaScore Backend Running");
// });


// app.post("/borrow", async (req, res) => {
//   try {

//     const features = req.body.features;

//     // Call AI model
//     const aiResponse = await axios.post(AI_API, {
//       features: features
//     });

//     const score = aiResponse.data.credit_score;

//     console.log("Credit Score:", score);

//     if(score < 60){
//       return res.json({
//         message: "Loan Rejected",
//         credit_score: score
//       });
//     }

//     // Borrow from smart contract
//     const tx = await lendingContract.borrow(
//       ethers.parseUnits("100", 6) // 100 USDC
//     );

//     await tx.wait();

//     res.json({
//       message: "Loan Approved",
//       credit_score: score,
//       transaction: tx.hash
//     });

//   } catch (error) {

//     console.error(error);

//     res.status(500).send("Borrow process failed");

//   }
// });


// app.post("/borrow", async (req, res) => {
//   try {

//     // Get simple inputs from frontend
//     const income = Number(req.body.income);
//     const age = Number(req.body.age);
//     const history = Number(req.body.loan_history);

//     // Build full feature vector (23 features required by AI model)
//     const features = [
//       income,   // LIMIT_BAL
//       2,        // SEX
//       2,        // EDUCATION
//       1,        // MARRIAGE
//       age,      // AGE

//       history, 0, 0, 0, 0, 0,  // PAY_0 to PAY_5

//       5000, 4000, 3000, 2000, 1000, 500,  // BILL_AMT1-6

//       1000, 1000, 1000, 1000, 1000, 1000   // PAY_AMT1-6
//     ];

//     // Call AI model
//     const aiResponse = await axios.post(AI_API, {
//       features: features
//     });

//     const score = aiResponse.data.credit_score;

//     console.log("Credit Score:", score);

//     if (score < 60) {
//       return res.json({
//         message: "Loan Rejected",
//         credit_score: score
//       });
//     }

//     // Borrow from smart contract
//     const tx = await lendingContract.borrow(
//       ethers.parseUnits("100", 6)
//     );

//     await tx.wait();

//     res.json({
//       message: "Loan Approved",
//       credit_score: score,
//       transaction: tx.hash
//     });

//   } catch (error) {

//     console.error(error);

//     res.status(500).send("Borrow process failed");

//   }
// });

// app.listen(5000, () => {
//   console.log("Backend running on port 5000");
// });




































































// const express = require("express");
// const axios = require("axios");
// const cors = require("cors");
// const { ethers } = require("ethers");

// const contractABI = require("./abi/PolkaScoreLending.json").abi;

// const app = express();

// app.use(cors());
// app.use(express.json());

// const AI_API = "http://127.0.0.1:8000/predict";

// // Hardhat local network
// const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

// // Hardhat account private key
// const privateKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

// const wallet = new ethers.Wallet(privateKey, provider);

// // Smart contract address
// const contractAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

// const lendingContract = new ethers.Contract(
//   contractAddress,
//   contractABI,
//   wallet
// );

// // TEST ROUTE
// app.get("/", (req, res) => {
//   res.send("PolkaScore Backend Running");
// });

// // BORROW ROUTE
// app.post("/borrow", async (req, res) => {
//   try {

//     // SAFE INPUTS (no null values)
//     console.log("Frontend Data:", req.body);
//     const income = Number(req.body.income) || 20000;
//     const age = Number(req.body.age) || 35;
//     const history = Number(req.body.loan_history) || 0;

//     // ALWAYS 23 FEATURES (same as model training)
//     const features = [

//       income,   // LIMIT_BAL
//       2,        // SEX
//       2,        // EDUCATION
//       1,        // MARRIAGE
//       age,      // AGE

//       history, 0, 0, 0, 0, 0,   // PAY_0 to PAY_6

//       5000, 4000, 3000, 2000, 1000, 500,   // BILL_AMT1-6

//       1000, 1000, 1000, 1000, 1000, 1000    // PAY_AMT1-6
//     ];

//     // Call AI model
//     const aiResponse = await axios.post(AI_API, {
//       features: features
//     });

//     const score = aiResponse.data.credit_score;

//     console.log("Credit Score:", score);

//     // Loan rejection condition
//     if (score < 60) {

//       return res.json({
//         status: "REJECTED",
//         credit_score: score
//       });

//     }

//     // Smart contract borrow
//     const tx = await lendingContract.borrow(
//       ethers.parseUnits("100", 6)
//     );

//     await tx.wait();

//     res.json({
//       status: "APPROVED",
//       credit_score: score,
//       tx_hash: tx.hash
//     });

//   } catch (error) {

//     console.error(error);

//     res.status(500).json({
//       error: "Borrow process failed"
//     });

//   }
// });

// app.listen(5000, () => {
//   console.log("Backend running on port 5000");
// });











































// const express = require("express");
// const axios = require("axios");
// const cors = require("cors");
// const { ethers } = require("ethers");

// const contractABI = require("./abi/PolkaScoreLending.json").abi;

// const app = express();

// app.use(cors());
// app.use(express.json());

// const AI_API = "http://127.0.0.1:8000/predict";

// // Hardhat local network
// const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

// // Hardhat account private key
// const privateKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

// const wallet = new ethers.Wallet(privateKey, provider);

// // Smart contract address
// const contractAddress = "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9";

// const lendingContract = new ethers.Contract(
//   contractAddress,
//   contractABI,
//   wallet
// );



// // TEST ROUTE
// app.get("/", (req, res) => {
//   res.send("PolkaScore Backend Running");
// });


// // BORROW ROUTE
// app.post("/borrow", async (req, res) => {
//   try {

//     console.log("Frontend Data:", req.body);

//     // SAFE INPUTS
//     const income = Number(req.body.income) || 20000;
//     const age = Number(req.body.age) || 35;
//     const history = Number(req.body.loan_history) || 0;

//     // NEW: Loan amount from frontend
//     const loanAmount = Number(req.body.amount) || 100;

//     // ALWAYS 23 FEATURES (same as AI model)
//     const features = [

//       income,   // LIMIT_BAL
//       2,        // SEX
//       2,        // EDUCATION
//       1,        // MARRIAGE
//       age,      // AGE

//       history, 0, 0, 0, 0, 0,   // PAY_0 to PAY_5

//       5000, 4000, 3000, 2000, 1000, 500,   // BILL_AMT1-6

//       1000, 1000, 1000, 1000, 1000, 1000   // PAY_AMT1-6
//     ];
    
    
//     // Call AI model
//     const aiResponse = await axios.post(AI_API, {
//       features: features
//     });

//     const score = aiResponse.data.credit_score;

//     console.log("Credit Score:", score);

//     const tx1 = await lendingContract.setCreditScore(wallet.address, score);
//     await tx1.wait();
//     // Loan rejection condition
//     if (score < 60) {

//       return res.json({
//         status: "REJECTED",
//         credit_score: score
//       });

//     }
    

    
//     // Borrow from smart contract
//    const tx2 = await lendingContract.borrow(
//    ethers.parseUnits(loanAmount.toString(), 6)
//     );

//     await tx2.wait();


//     res.json({
//       status: "APPROVED",
//       credit_score: score,
//       loan_amount: loanAmount,
//       tx_hash: tx2.hash
//     });

//   } catch (error) {

//     console.error(error);

//     res.status(500).json({
//       error: "Borrow process failed"
//     });

//   }
// });


// app.post("/repay", async (req, res) => {
//   try {

//     console.log("Repay request received");

//     // approve token spending first
//     const approveTx = await tokenContract.approve(
//       contractAddress,
//       ethers.parseUnits("1000", 6)
//     );

//     await approveTx.wait();

//     // call repay function
//     const tx = await lendingContract.repay();

//     await tx.wait();

//     res.json({
//       status: "REPAID",
//       tx_hash: tx.hash
//     });

//   } catch (error) {

//     console.error(error);

//     res.status(500).json({
//       error: "Repayment failed"
//     });

//   }
// });

// app.listen(5000, () => {
//   console.log("Backend running on port 5000");
// });















const express = require("express");
const axios = require("axios");
const cors = require("cors");
const { ethers } = require("ethers");

const contractABI = require("./abi/PolkaScoreLending.json").abi;
const tokenABI = require("./abi/MockUSDC.json").abi;

const app = express();

app.use(cors());
app.use(express.json());

const AI_API = "http://127.0.0.1:8000/predict";


// Hardhat provider
const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");


// Hardhat default private key
const privateKey =
"0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";

const wallet = new ethers.Wallet(privateKey, provider);


// CONTRACT ADDRESSES (UPDATED)
const lendingAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
const tokenAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";


// Lending Contract
const lendingContract = new ethers.Contract(
  lendingAddress,
  contractABI,
  wallet
);


// Token Contract
const tokenContract = new ethers.Contract(
  tokenAddress,
  tokenABI,
  wallet
);



// TEST ROUTE
app.get("/", (req, res) => {
  res.send("PolkaScore Backend Running");
});


// BORROW ROUTE
app.post("/borrow", async (req, res) => {
  try {

    console.log("Frontend Data:", req.body);

    const income = Number(req.body.income) || 20000;
    const age = Number(req.body.age) || 35;
    const history = Number(req.body.loan_history) || 0;
    const loanAmount = Number(req.body.amount) || 100;

    const features = [

      income,
      2,
      2,
      1,
      age,

      history, 0, 0, 0, 0, 0,

      5000, 4000, 3000, 2000, 1000, 500,

      1000, 1000, 1000, 1000, 1000, 1000
    ];

    // AI Prediction
    const aiResponse = await axios.post(AI_API, {
      features: features
    });

    const score = aiResponse.data.credit_score;

    console.log("Credit Score:", score);


    // Store score on blockchain
    const tx1 = await lendingContract.setCreditScore(wallet.address, score);
    await tx1.wait();


    if (score < 60) {

      return res.json({
        status: "REJECTED",
        credit_score: score
      });

    }


    // Borrow loan
    const tx2 = await lendingContract.borrow(
      ethers.parseUnits(loanAmount.toString(), 6)
    );

    await tx2.wait();

    res.json({
      status: "APPROVED",
      credit_score: score,
      loan_amount: loanAmount,
      tx_hash: tx2.hash
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Borrow process failed"
    });

  }
});



app.post("/repay", async (req, res) => {
  try {

    console.log("Repay request received");

    // get current debt
    const debt = await lendingContract.userDebt(wallet.address);

    const debtValue = Number(ethers.formatUnits(debt, 6));

    const interest = (debtValue * 8) / 100;

    const totalRepay = debtValue + interest;

    // approve tokens
    const approveTx = await tokenContract.approve(
      lendingAddress,
      ethers.parseUnits(totalRepay.toString(), 6)
    );

    await approveTx.wait();

    // repay loan
    const tx = await lendingContract.repay();

    await tx.wait();

    res.json({
      status: "REPAID",
      loan_amount: debtValue,
      interest: interest,
      total_repayment: totalRepay,
      tx_hash: tx.hash
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Repayment failed"
    });

  }
});




app.get("/loan-status", async (req, res) => {

  try {

    const debt = await lendingContract.userDebt(wallet.address);

    const debtValue = Number(ethers.formatUnits(debt, 6));

    if (debtValue === 0) {

      return res.json({
        loan_status: "NO_ACTIVE_LOAN",
        debt: 0,
        interest: 0,
        total_repayment: 0
      });

    }

    const interest = (debtValue * 8) / 100;

    const totalRepayment = debtValue + interest;

    res.json({
      loan_status: "ACTIVE",
      debt: debtValue,
      interest: interest,
      total_repayment: totalRepayment
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Failed to fetch loan status"
    });

  }

});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});