import MoodInput from "@/components/Moodinput"
import MoodOutput from "@/components/Moodoutput"
import { useState } from "react"


const Home = () => {

    const [mood,setMood] = useState("");
    const[subject ,setSubject] = useState("");
    const[footer ,setFooter] = useState("");
    const[generated ,setGenerated] = useState(false);

    const handlegGenerate = () =>{
        const lowerMood = mood.toLowerCase();

        if(lowerMood.includes("happy")){
            setSubject("Feeling Great Today !");
            setFooter("Stay awesome")
        }else if(lowerMood.includes("sad")){
            setSubject("Just another tough day...")
            setFooter("Sending hugs");  
        }else if(lowerMood.includes("angry")){
            setSubject("Need to cool of...")
            setFooter("Deep Breaths");  
        }else{
            setSubject("Mood Update")
            setFooter("Catch you later");  
        }
        setGenerated(true)
    }

    const handleReset = () =>{
        setMood("");
        setSubject("");
        setFooter("");
        setGenerated(false)
    }


  return (
    <div className='max-w-xl mx-auto mt-20 p-6 rounded-lg shadow-sm bg-white space-y-6'>
        <h2 className='text-2xl font-bold text-gray-800'>Moodmail Generator</h2>

       {!generated ?(
         <MoodInput mood={mood} setMood={setMood}
         onGenerate={handlegGenerate}
         disabled={generated}
         />
       ):(<MoodOutput subject={subject} footer={footer} onReset={handleReset} />
        
       )}

         
    </div>
  )
}

export default Home
