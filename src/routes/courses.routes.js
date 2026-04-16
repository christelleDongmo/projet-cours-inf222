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
const idParam=req.params.id;
    const course=courses.find(c=>c.id===parseInt(idParam));
    if(!course){
        return res.status(404).json({message:"Cours introuvable"});
    }
    res.json(course);
});

router.post("/",(req,res)=>{
    console.log("NOUVELLE REQUETE");
    console.log("BODY RECU");

    const {title,teacher,credits}=req.body;

     if(!title || !teacher || !credits)
    {
        return res.status(400).json({message:"Tous les champs sont obligatoires"});
    }

    const newCourse ={
        id: courses.length+1,
        title : req.body.title,
        teacher : req.body.teacher,
        credits : req.body.credits
    };
    
   
    courses.push(newCourse);
    res.status(201).json(newCourse);
});
router.delete("/:id",(req,res)=>{
    const idParams=req.params.id;
    const index=courses.findIndex(c=>c.id===parseInt(idParams));

    if(index===-1){
          return res.status(404).json({message:"Cours introuvable"});
    }
    const deletedCourse=courses.splice(index,1);

    res.status(201).json({message:"Cours supprime avec succes!"});
});

module.exports=router;