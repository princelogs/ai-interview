function VideoPanel() {
    return (
        <div className="bg-white/10 w-full h-96 rounded-2xl backdrop-blur-xl border border-gray-700 flex flex-col items-center justify-center">

            <div className="text-gray-400 mb-6">
                Camera Preview
            </div>

            {/* Mic Button */}
            <button className="bg-red-600 hover:bg-red-700 w-16 h-16 rounded-full flex items-center justify-center text-xl transition-all">
                🎤
            </button>

        </div>
    );
}

export default VideoPanel;