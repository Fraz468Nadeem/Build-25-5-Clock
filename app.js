const { useState, useEffect, useRef } = React;

function App() {
    const [breakLength, setBreakLength] = useState(5);
    const [sessionLength, setSessionLength] = useState(25);
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isRunning, setIsRunning] = useState(false);
    const [timerLabel, setTimerLabel] = useState("Session");
    const audioRef = useRef(null);
    const intervalRef = useRef(null);
    const timeoutRef = useRef(null);

    useEffect(() => {
        setTimeLeft(sessionLength * 60);
    }, [sessionLength]);

    useEffect(() => {
        if (isRunning) {
            intervalRef.current = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            clearInterval(intervalRef.current);
        }

        return () => clearInterval(intervalRef.current);
    }, [isRunning]);

    useEffect(() => {
        if (timeLeft === 0 && isRunning) {
            playBeep();
            timeoutRef.current = setTimeout(() => {
                if (timerLabel === "Session") {
                    setTimerLabel("Break");
                    setTimeLeft(breakLength * 60);
                } else {
                    setTimerLabel("Session");
                    setTimeLeft(sessionLength * 60);
                }
            }, 1000);
        }
        return () => clearTimeout(timeoutRef.current);
    }, [timeLeft, isRunning, timerLabel, breakLength, sessionLength]);

    const playBeep = () => {
        if (audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play();
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleBreakDecrement = () => {
        if (breakLength > 1) {
            setBreakLength(breakLength - 1);
            if (timerLabel === "Break" && !isRunning) {
                setTimeLeft((breakLength - 1) * 60);
            }
        }
    };

    const handleBreakIncrement = () => {
        if (breakLength < 60) {
            setBreakLength(breakLength + 1);
            if (timerLabel === "Break" && !isRunning) {
                setTimeLeft((breakLength + 1) * 60);
            }
        }
    };

    const handleSessionDecrement = () => {
        if (sessionLength > 1) {
            setSessionLength(sessionLength - 1);
            if (timerLabel === "Session" && !isRunning) {
                setTimeLeft((sessionLength - 1) * 60);
            }
        }
    };

    const handleSessionIncrement = () => {
        if (sessionLength < 60) {
            setSessionLength(sessionLength + 1);
            if (timerLabel === "Session" && !isRunning) {
                setTimeLeft((sessionLength + 1) * 60);
            }
        }
    };

    const handleStartStop = () => {
        setIsRunning(!isRunning);
    };

    const handleReset = () => {
        setIsRunning(false);
        setBreakLength(5);
        setSessionLength(25);
        setTimeLeft(25 * 60);
        setTimerLabel("Session");
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
        clearTimeout(timeoutRef.current);
    };

    return (
        <div className="container">
            <h1>25 + 5 Clock</h1>
            
            <div className="controls">
                <div className="control-group">
                    <h2 id="break-label">Break Length</h2>
                    <div className="button-group">
                        <button 
                            id="break-decrement" 
                            className="control-btn"
                            onClick={handleBreakDecrement}
                        >
                            -
                        </button>
                        <button 
                            id="break-increment" 
                            className="control-btn"
                            onClick={handleBreakIncrement}
                        >
                            +
                        </button>
                    </div>
                    <div id="break-length" className="length-display">
                        {breakLength}
                    </div>
                </div>

                <div className="control-group">
                    <h2 id="session-label">Session Length</h2>
                    <div className="button-group">
                        <button 
                            id="session-decrement" 
                            className="control-btn"
                            onClick={handleSessionDecrement}
                        >
                            -
                        </button>
                        <button 
                            id="session-increment" 
                            className="control-btn"
                            onClick={handleSessionIncrement}
                        >
                            +
                        </button>
                    </div>
                    <div id="session-length" className="length-display">
                        {sessionLength}
                    </div>
                </div>
            </div>

            <div className={`timer ${isRunning ? 'running' : ''}`}>
                <div id="timer-label" className="timer-label">
                    {timerLabel}
                </div>
                <div id="time-left" className="time-display">
                    {formatTime(timeLeft)}
                </div>
            </div>

            <div className="timer-controls">
                <button 
                    id="start_stop" 
                    className="timer-btn start-stop"
                    onClick={handleStartStop}
                >
                    {isRunning ? 'Pause' : 'Start'}
                </button>
                <button 
                    id="reset" 
                    className="timer-btn reset"
                    onClick={handleReset}
                >
                    Reset
                </button>
            </div>

            <audio 
                id="beep" 
                ref={audioRef}
                src="https://raw.githubusercontent.com/freeCodeCamp/cdn/master/build/testable-projects-fcc/audio/BeepSound.wav"
                preload="auto"
            />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
