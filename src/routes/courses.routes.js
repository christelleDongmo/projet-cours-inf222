const express=require("express");
const router=express.Router();

console.log("routes chargees!!");

let courses=[
    { id:1,
        title:'Algorithmique',
        teacher:'Dr Nji',
        credits:6
    },
    { id:2,
        title:'Developpement Web',
        teacher:'Dr Jiomekong',
        credits:6
    },
    { id:3,
        title:'Base de donnees',
        teacher:'Dr Kouokam',
        credits:6
    },
    { id:4,
        title:'Complexite',
        teacher:'Dr Tapamo',
        credits:6
    },
    { id:5,
        title:'Securite',
        teacher:'Dr Ebele',
        credits:3
    },
        { id:6,
        title:'Data science',
        teacher:'Dr Maxwell',
        credits:3
    } ]
router.get("/",(req,res)=>{
    res.json(courses);
});
router.get("/:id",(req,res)=>{
    const id=parselnt(req.params.id);
    const course=courses.find(c=>c.id===id);
    if(!course){
        return res.status(404).json({message:"Cours introuvable"});
    }
    res.json(course);
});

router.post("/",(req,res)=>{
    console.log("POST EXECUTE");
    const {title,teacher,credits}=req.body;
    
    if(!title||!teacher||!credits){
        return res.status(404).json({message:"Tous les champs sont obligatoires"});
    }
    const lastId=courses.length >0?
    courses[courses.length-1].id : 0;

    const newCourse={
        id:lastId + 1,
        title,
        teacher,
        credits
    };

    courses.push(newCourse);
    res.status(201).json(newCourse);
    res.json({message: "POST OK!"});
});
router.delete("/:id",(req,res)=>{
    const id=parselnt(req.params.id);
    const index=courses.findIndex(c=>c.id===id);

    if(index===-1){
          return res.status(404).json({message:"Cours introuvable"});
    }
    const deletedCourse=courses.splice(index,1);

    res,json({message:"Cours supprime avec succes!",course: deletedCourse });
});

module.exports=router;