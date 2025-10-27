import { ApolloServer, BaseContext } from "@apollo/server";
import {startServerAndCreateNextHandler} from "@as-integrations/next";
import dbConnect from "../../middleware/db-connect";
import {typeDefs} from "../../graphql/schema";
import { resolvers } from "../../graphql/resolvers";  
import { NextApiHandler, NextApiRequest, NextApiResponse } from "next";  

const apolloServer = new ApolloServer<BaseContext>({
    typeDefs,
    resolvers,
});
const handler = startServerAndCreateNextHandler(apolloServer, {
    context: async (req, res) => {
        const connected = await dbConnect();
        return { dbConnected: connected };
    }
});

 const allowCors =
    (fn: NextApiHandler) =>
    async (req: NextApiRequest, res: NextApiResponse) => {
        res.setHeader("Allow", "POST");
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Methods", "POST");
        res.setHeader("Access-Control-Allow-Headers", "*");
        res.setHeader("Access-Control-Allow-Credentials", "true");

        if (req.method === "OPTIONS") {
            res.status(200).end();
        }
        return await fn(req, res);
    };

 const connectDB = (fn: NextApiHandler) =>
    async (req: NextApiRequest, res: NextApiResponse) => {
        await dbConnect();
        return await fn(req, res);
    };
    
    export default connectDB(allowCors(handler));