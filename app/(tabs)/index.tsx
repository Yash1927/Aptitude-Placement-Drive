import { useEffect, useState } from "react";
import "../../global.css"
import { Pressable, Text, View } from "react-native";
import {quiz} from '../../constant/data'
import { useFonts, Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';

 
export default function App() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_700Bold,
  });

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0)
  const [result, showResult] = useState(false)
  const [selected, setSelected] = useState(null)
  const [tick, setTick] = useState(false)


  const Next = (i)=>{
    if (selected !== null) return
    setSelected(i)
    showResult(true)
    if (quiz[idx].answerIndex === i){
      setScore(prev=> prev+1)
      setTick(true)
    }

    setTimeout(()=> {
      if (idx < quiz.length -1){
      setIdx(prev=> prev+1)
      showResult(false)
      setSelected(null)
      setTick(false)
      }  
    }, 800)
    


  }

  const [time, setTime] = useState(30);
  useEffect(()=> {
    setTime(30)
    const Timer = setInterval(()=>{
      setTime((prev) => prev-1)
    }, 1000)
    return ()=> clearInterval(Timer)
  }, [idx])

  useEffect(()=> {
    if (time === 0){
      setIdx(prev=> prev+1)
      setTime(30)
    }
  },[time])



  if (!fontsLoaded) return null;

  return (
    <View className="flex-1 bg-blue-50 px-5 pt-14">

      {/* HEADER */}
      <View className="flex-row justify-between items-center bg-white rounded-3xl px-5 py-4 h-fit shadow-md">
        <Text className="text-lg font-semibold text-gray-800">
          Question {idx+1} of 26
        </Text>

        <View className="h-16 w-16 rounded-full border-4 border-[#BAA8F2] border-l-gray-300 items-center justify-center bg-white">
          <Text className="text-sm font-semibold text-gray-700">
            {time}
          </Text>
        </View>
      </View>

      {/* PROGRESS BAR */}
      <View className="flex-row justify-between mt-6">
        {Array.from({ length: 10 }).map((_, i) => (
          <View
            key={i}
            className={`h-2 flex-1 mx-1 rounded-full ${
              i < 26 ? "bg-[#BAA8F2]" : "bg-gray-200"
            }`}
          />
        ))}
      </View>

      {/* QUESTION CARD */}
      <View className="bg-white rounded-3xl p-6 mt-8 shadow-md">
        <Text className="text-xl text-center text-gray-800">
          {quiz[idx].quiz}
        </Text>
      </View>

      {/* OPTIONS */}
      <View className="mt-8">
        {quiz[idx].options.map((o, i) => {
          let visibility = "hidden"
          let wrong = "hidden"
          const isCorrect = quiz[idx].answerIndex === i
          const isSelected = selected === i
          let bgColor = "bg-white";
          if (result) {
            if (isCorrect) {
              bgColor = "bg-green-400"
            } else if (isSelected && !isCorrect){
              bgColor = "bg-red-400"
            }
          }
          if (result && isCorrect){
            visibility = "visible"
          } else if (isSelected && !isCorrect) {
            wrong = "visible"
          }

        
          return (
          <Pressable
            key={i}
            onPress={()=> {Next(i)}}
            className={`p-4 rounded-2xl mt-4 border transition-all flex flex-row justify-center ${bgColor}`}
          >
            <Text
              className={`text-center font-normal flex-1 text-base`}
            >
              {o}
            </Text>
            <Text className={`${visibility}`}>
                ✅
              </Text>
              <Text className={`${wrong}`}>
                ❌
              </Text>
          </Pressable>
        
        )})}
      </View>

      {/* NEXT BUTTON */}
      <Pressable
        onPress={Next}
        className={`mt-10 p-4 rounded-2xl items-center ${
          idx === null ? "bg-gray-300" : "bg-purple-800"
        }`}
      >
        <Text className="text-white font-semibold text-base">
          Next Question
        </Text>
      </Pressable>
      <Text>{score}</Text>
    </View>
  );
}
