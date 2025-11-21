import FileUpload from "../components/FileUpload";
import axios from "axios";
import { useEffect, useState } from "react";
import MatchScore from "../components/MatchScore";
import ChatInterface from "../components/Chat";
import LetMenuBar from "../components/LeftMenuBar";
import LoadingModal from "../components/LoadingModal";

export const DashBoard = () => {
    const [loading, setLoading] = useState(false);
    const [resume, setResume] = useState<File | null>(null);
    const [jd, setJD] = useState<File | null>(null);
    const [atsScore, setATSScore] = useState(null);
    const [messages, setMessages] = useState([])
    const [prompt, setPrompt] = useState('')
    const[info,setInfo]=useState({
        strengths :[],
        gaps:[]
    })

    const [tab, setTab] = useState('upload')


    const onChangeTab = (tab: string) => {
        setTab(tab)
    }


    useEffect(() => {
        if (atsScore != null) {
            setTimeout(() => {
                setTab('chat')
            }, 2000)
        }

    }, [atsScore])


    const onSend = async (msg: string) => {

        const res = await axios.post(`https://ats-backend-api-1.onrender.com/chat`, {
            question: msg
        })
        const reply = res.data.answer;
        //@ts-ignore
        setMessages((prev) => [...prev, { role: "assistant", content: reply }])


    }

    const handleJDUpload = (file: File) => {
        setJD(file);
    };

    const handleResumeUpload = (file: File) => {
        setResume(file);
    };

    const calculateATSSCore = async () => {
        if (!resume || !jd) {
            alert("Please upload BOTH Resume and Job Description!");
            return; 
        }

        try {
            setLoading(true);



            const formData = new FormData();
            formData.append("resume", resume as File);
            formData.append("jd", jd as File);

            const res = await axios.post(
                "https://ats-backend-api-1.onrender.com/score",
                formData,
                {
                    headers: { "Content-Type": "multipart/form-data" },
                }
            );
            setATSScore(res.data.matchScore)
            setInfo({
                strengths : res.data.strengths,
                gaps: res.data.gaps,
            })
            setTab('atsInfo')

            console.log("ATS Score Response:", res.data);
            alert("ATS Score Calculated Successfully!");

        } catch (error) {
            console.error("ATS Score Error:", error);
            alert("ATS Score Calculation Failed!");
        } finally {
            setLoading(false);
        }
    };


    const tabToComponentMappper: Record<string, React.ReactNode> = {
        "upload": <FileUpload
            onJDUpload={handleJDUpload}
            onResumeUpload={handleResumeUpload}
            getATSSCore={calculateATSSCore}
            jd={jd?.name}
            resume={resume?.name}

        />,
        //@ts-ignore
        "atsInfo": <MatchScore gaps={info?.gaps} strengths={info?.strengths} score={atsScore} />,
        "chat": <ChatInterface
            input={prompt}
            setInput={setPrompt}
            messages={messages}
            setMessages={setMessages}

            onSend={onSend} />
    }

    return (
        <div className="w-full h-screen flex">
            <div className="w-1/4 h-full bg-white p-4">
                <LetMenuBar active={tab} onChange={onChangeTab} />
            </div>

            <div className="w-3/4 h-full p-6 overflow-y-auto shadow-lg bg-slate-100">
                <div className="text-5xl font-bold text-rose-700 mb-6 text-center">
                    ATS APP
                </div>

                <div className="w-full">
                    {tabToComponentMappper[tab]}
                </div>
            </div>
            <LoadingModal open={loading}/>
        </div>
    );
};

