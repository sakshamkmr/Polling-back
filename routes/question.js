const router = require("express").Router();
// const Question = require("../schemas/question"); // Commented out

router.get('/liveQuestion', async (req, res)=>{
    try{
        // const liveQuestion = await Question.findOne({status:'active'}); // Commented out
        // res.status(200).json(liveQuestion); // Commented out
        res.status(200).json({ message: "This route is currently disabled." }); // Simplified response
    }
    catch(e){
        console.error("Error fetching questions:", e);
        return res.status(500).json({ message: "Internal server error" });
    }
})

module.exports = router;