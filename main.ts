import { dasApi } from '@metaplex-foundation/digital-asset-standard-api';
import { das } from '@metaplex-foundation/mpl-core-das';
import { createSolanaRpc, address } from "@solana/kit";
import { publicKey } from '@metaplex-foundation/umi';
import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';
import dotenv from 'dotenv';

dotenv.config();

const RPC_ADDRESS = process.env.RPC_ADDRESS || "";
const WALLET_KEY = process.env.WALLET_KEY || "";

// Our Whitelist NFTs
const whitelistNFTs = [
    {
        mint: "2DMMamkkxQ6zDMBtkFp8KH7FoWzBMBA1CGTYwom4QH6Z",
        type: "SPL-Token",
        name: "Seeker Phone"
    },
    {
        mint: "Str4rEwcTfvMRUsnF1mUEE5EMgaiBwpc5zw1axC9Ktk",
        type: "MPL-Core",
        name: "Superteam Member NFT"
    }
];

async function checkSeekerPhoneNFT(
    walletAddress: string, 
    seekerPhoneMint: string) {

    const rpc = createSolanaRpc(
        RPC_ADDRESS
    );
    
    try {
        console.log(`Checking for Seeker Phone NFT...`);
        const response = await rpc.getTokenAccountsByOwner(address(walletAddress), 
            {
                mint: address(seekerPhoneMint),
            }, 
            {
                encoding: "jsonParsed"
            }
        ).send();

        if (response.value.length > 0) {
            console.log(`Seeker Phone NFT found`);
            return true;
        } else {
            console.log(`Seeker Phone NFT not found`);
            return false;
        }
        
    } catch (error) {
        console.error("Error checking Seeker Phone NFT:", error);
        return false;
    }
}

async function checkSuperteamNFT(
    walletAddress: string, 
    collectionAddress: string) 
    {
        const umi = createUmi(
            RPC_ADDRESS
        );
        
        umi.use(dasApi());
        
        const assetsByCollection = await das.getAssetsByOwner(
            umi, 
            {
                owner: publicKey(walletAddress)
            }
        );

        for (const asset of assetsByCollection) {
            let updateAuth = asset.updateAuthority.address;
            if (updateAuth === collectionAddress) {
                console.log("Superteam NFT found")
                return true;
            }
            else {
                return false;
            }
        }
}

// Main function to check whitelist
async function authorize(walletAddress: string): Promise<boolean> {

    const seekerAuth = await checkSeekerPhoneNFT(walletAddress, whitelistNFTs[0].mint);

    if (seekerAuth) {
        return true;
    } else {
        console.log("Seeker Phone NFT not found, checking for Superteam NFT");
            const superteamAuth = await checkSuperteamNFT(walletAddress, whitelistNFTs[1].mint);
            if (superteamAuth) {
                return true;
            } else {
                return false;
            }
    }
}

// example wallet address
const auth = await authorize(WALLET_KEY); // enter wallet address here. 
console.log("User is authorized: ", auth);