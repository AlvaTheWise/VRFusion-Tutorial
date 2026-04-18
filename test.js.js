const Auction = artifacts.require("Auction");
const truffleAssert = require("truffle-assertions");

contract("AuctionContract", (accounts) => {
  let auctionInstance;

  it("Should set bidders", async () => {
    auctionInstance = await Auction.deployed();
    assert.notEqual(auctionInstance, null, "Contract should be deployed");
  }).timeout(10000);

  it("Should register a bidder", async () => {
    await auctionInstance.register({ from: accounts[0], value: web3.utils.toWei("1", "ether") });
    const details = await auctionInstance.getPersonDetails(accounts[0]);
    assert.equal(details, accounts[0], "Registered address should match");
  }).timeout(10000);

  it("Should NOT allow to bid more than remaining tokens", async () => {
    await auctionInstance.register({ from: accounts[0], value: web3.utils.toWei("1", "ether") });
    await truffleAssert.reverts(
      auctionInstance.bid(0, 6, { from: accounts[0], value: web3.utils.toWei("1", "ether") }),
      "Cannot bid more than remaining tokens"
    );
  }).timeout(10000);

  it("Should NOT allow non owner to reveal winners", async () => {
    await auctionInstance.register({ from: accounts[1], value: web3.utils.toWei("1", "ether") });
    await auctionInstance.bid(0, 1, { from: accounts[1], value: web3.utils.toWei("1", "ether") });
    await truffleAssert.reverts(
      auctionInstance.revealWinner(0, { from: accounts[1] }),
      "Only owner can reveal winners"
    );
  }).timeout(10000);

  it("Should set winners", async () => {
    await auctionInstance.register({ from: accounts[0], value: web3.utils.toWei("1", "ether") });
    await auctionInstance.bid(0, 1, { from: accounts[0], value: web3.utils.toWei("1", "ether") });
    await auctionInstance.revealWinner(0, { from: accounts[0] });
    const winner = await auctionInstance.winners(0);
    assert.notEqual(winner, "0x0000000000000000000000000000000000000000", "Winner should be set");
  }).timeout(10000);
});