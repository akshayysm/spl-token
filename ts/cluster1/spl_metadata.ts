import wallet from "./wallet/akshay-wallet.json";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults"
import { 
    createMetadataAccountV3, 
    CreateMetadataAccountV3InstructionAccounts, 
    CreateMetadataAccountV3InstructionArgs,
    DataV2Args,
    findMetadataPda
} from "@metaplex-foundation/mpl-token-metadata";

import { createSignerFromKeypair, signerIdentity, publicKey, none } from "@metaplex-foundation/umi";

import { bs58 } from "@coral-xyz/anchor/dist/cjs/utils/bytes";

// Define our Mint address
const mint = publicKey("65uaiKRqtwCiWSYLhUxhrBYHurBjR78dwfAcWFCibQo2")

// Create a UMI connection
const umi = createUmi('https://api.devnet.solana.com');
const metadata = findMetadataPda(umi, { mint });

const keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet));
const signer = createSignerFromKeypair(umi, keypair);
umi.use(signerIdentity(signer));

(async () => {
    try {
        // Start here
        let accounts: CreateMetadataAccountV3InstructionAccounts = { 
            metadata,
            mint,
            mintAuthority: signer,
            payer: signer,
            updateAuthority: signer,
        }

        let data: DataV2Args = {
            name: "Deep Blue",
            symbol: "DBC",
            uri: "https://raw.githubusercontent.com/akshayysm/solana-token-assets/main/metadata.json",
            sellerFeeBasisPoints: 1000,
            creators: none(),
            collection: none(),
            uses: none()
            
        }

        let args: CreateMetadataAccountV3InstructionArgs = {
            data,
            isMutable: false,
            collectionDetails: none()
        }

         let tx = createMetadataAccountV3(
            umi,
            {
                ...accounts,
                ...args
            }
        )

         let result = await tx.sendAndConfirm(umi);
         console.log(bs58.encode(result.signature));
    } catch(e) {
        console.error(`Oops, something went wrong: ${e}`)
    }
})();
