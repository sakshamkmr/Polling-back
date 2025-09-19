const router = require("express").Router();
const Question = require("../schemas/question");

router.get('/liveQuestion', async (req, res)=>{
    try{
        const liveQuestion = await Question.findOne({status:'active'});
        res.status(200).json(liveQuestion);
    }
    catch(e){
        console.error("Error fetching questions:", e);
        return res.status(500).json({ message: "Internal server error" });
    }
})

module.exports = router;