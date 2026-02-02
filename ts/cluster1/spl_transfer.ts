import { Commitment, Connection, Keypair, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js"
import wallet from "./wallet/akshay-wallet.json";
import { getOrCreateAssociatedTokenAccount, transfer } from "@solana/spl-token";

// We're going to import our keypair from the wallet file
const keypair = Keypair.fromSecretKey(new Uint8Array(wallet));

//Create a Solana devnet connection
const commitment: Commitment = "confirmed";
const connection = new Connection("https://api.devnet.solana.com", commitment);

// Mint address
const mint = new PublicKey("65uaiKRqtwCiWSYLhUxhrBYHurBjR78dwfAcWFCibQo2");

// Recipient address
const to = new PublicKey("FdUzBqV6nCKgmeLm4XLRt2Sdj38iE5Uz6RaXofqYrhd");

(async () => {
    try {
        // Get the token account of the fromWallet address, and if it does not exist, create it

        // Get the token account of the toWallet address, and if it does not exist, create it

        // Transfer the new token to the "toTokenAccount" we just created
        const fromWallet = await getOrCreateAssociatedTokenAccount(
      connection,
      keypair,
      mint,
      keypair.publicKey
    );

    const toWallet = await getOrCreateAssociatedTokenAccount(
      connection,
      keypair,
      mint,
      to
    );

    const amount = 10_000_000; 

    const signature = await transfer(
      connection,
      keypair,
      fromWallet.address,
      toWallet.address,
      keypair.publicKey,
      amount
    );

    console.log("Transfer successful!");
    console.log("Transaction signature:", signature);
    } catch(e) {
        console.error(`Oops, something went wrong: ${e}`)
    }
})();