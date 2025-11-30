const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion } = require("mongodb");
const port = process.env.PORT || 3000;

const app = express();
app.use(cors());
app.use(express.json());

// mongodb------
const uri =
  "mongodb+srv://simpleDBuser:aFVroSyxpZhHaw1R@cluster0.jquttsn.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// -------------------------
app.get("/", (req, res) => {
  res.send("Md nikel ali");
});

async function run() {
  try {
    await client.connect();
    // database data send---
    const usersDB=client.db('usersDB');
    const mycollection=usersDB.collection('users')

    // add to api---
    app.post("/users", async(req, res) => {
      const newuser = req.body;
    //   console.log("newuser info", newuser);
      const result=await mycollection.insertOne(newuser)
      res.send(result)
    });

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // await client.close();
  }
}

run().catch(console.log);

app.listen(port, (req, res) => {
  console.log(`port is running${port}`);
});
// -------------------------------------

// simpleDBuser
// aFVroSyxpZhHaw1R
