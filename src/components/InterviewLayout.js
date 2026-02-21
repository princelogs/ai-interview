import QuestionPanel from "./QuestionPanel";
import VideoPanel from "./VideoPanel";

function InterviewLayout() {
    return (
        <div className="h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white flex">

            {/* Left Side */}
            <div className="w-1/2 p-10 backdrop-blur-lg bg-white/5 border-r border-gray-700">
                <QuestionPanel />
            </div>

            {/* Right Side */}
            <div className="w-1/2 p-10 flex items-center justify-center">
                <VideoPanel />
            </div>

        </div>
    );
}

export default InterviewLayout;