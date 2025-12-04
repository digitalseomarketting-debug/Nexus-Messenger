import React from 'react';
import { PhoneOff, MicOff, Video, VideoOff, Mic } from 'lucide-react';
import { User, CallState } from '../types';

interface CallModalProps {
  callState: CallState;
  onEndCall: () => void;
}

const CallModal: React.FC<CallModalProps> = ({ callState, onEndCall }) => {
  const [isMuted, setIsMuted] = React.useState(false);
  const [isVideoOff, setIsVideoOff] = React.useState(false);

  if (!callState.isActive || !callState.partner) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="flex flex-col items-center justify-between w-full h-full max-w-md p-8 md:h-[80vh] md:w-[400px] md:bg-gray-900 md:rounded-3xl md:border md:border-gray-800 relative overflow-hidden">
        
        {/* Background Blur Image for aesthetics */}
        <div className="absolute inset-0 z-0 opacity-30">
            <img src={callState.partner.avatar} className="w-full h-full object-cover blur-xl scale-125" />
        </div>

        {/* Header */}
        <div className="z-10 flex flex-col items-center mt-12">
          <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-blue-500 to-purple-500 mb-6 shadow-2xl">
            <img 
              src={callState.partner.avatar} 
              alt={callState.partner.name} 
              className="w-full h-full rounded-full object-cover border-4 border-gray-900"
            />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">{callState.partner.name}</h2>
          <p className="text-blue-300 animate-pulse">
            {callState.status === 'calling' ? 'Calling...' : '00:45'}
          </p>
        </div>

        {/* Controls */}
        <div className="z-10 w-full mb-8">
            <div className="bg-gray-800/80 backdrop-blur-md rounded-2xl p-6 flex justify-around items-center">
                <button 
                    onClick={() => setIsVideoOff(!isVideoOff)}
                    className={`p-4 rounded-full transition ${isVideoOff ? 'bg-white text-gray-900' : 'bg-gray-700/50 text-white hover:bg-gray-700'}`}
                >
                    {isVideoOff ? <VideoOff size={24} /> : <Video size={24} />}
                </button>
                
                <button 
                    onClick={() => setIsMuted(!isMuted)}
                    className={`p-4 rounded-full transition ${isMuted ? 'bg-white text-gray-900' : 'bg-gray-700/50 text-white hover:bg-gray-700'}`}
                >
                    {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
                </button>

                <button 
                    onClick={onEndCall}
                    className="p-4 rounded-full bg-red-500 text-white hover:bg-red-600 shadow-lg transform active:scale-95 transition"
                >
                    <PhoneOff size={28} />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CallModal;
