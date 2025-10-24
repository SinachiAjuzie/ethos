const { ethers } = require('hardhat');
// import { ethers } from "ethers";

async function main() {
    const [signer] = await ethers.getSigners();
    const ownerAddress = await signer.getAddress();
    const settlers = [ownerAddress]

    console.log("Deploying with address:", ownerAddress);

    const GoalFactory = await ethers.getContractFactory('GoalFactory', signer);
    const goalfactory = await GoalFactory.deploy(settlers, "0x9fB1005DF6A157387E92727Abe8C550405c31779");
    const goalfactoryAddress = await goalfactory.getAddress();

    console.log(`goal factory deployed to: ${goalfactoryAddress}`);

}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
});