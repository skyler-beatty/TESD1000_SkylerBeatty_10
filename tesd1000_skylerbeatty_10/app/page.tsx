"use client";
import { useState, useEffect } from "react";
import { useEffectEvent } from "react";
import { createConnection } from "./chat.js";
import { showNotification } from "./notifications.js";

const boxStyle = {
	border: "1px solid #ccc",
	borderRadius: "8px",
	padding: "1rem",
	flex: "1 1 200px",
};

const containerStyle = {
	display: "flex",
	flexDirection: "row" as const,
	gap: "1rem",
	padding: "1rem",
	flexWrap: "wrap" as const,
};

export default function Home() {
	return (
		<div style={containerStyle}>
			<div style={boxStyle}>
				<Timer />
			</div>
			<div style={boxStyle}>
				<TimerTwo />
			</div>
			<div style={boxStyle}>
				<TimerThree />
			</div>
			<div style={boxStyle}>
				<Chat />
			</div>
		</div>
	);
}

function Timer() {
	const [count, setCount] = useState(0);
	const [increment, setIncrement] = useState(1);

	useEffect(() => {
		const id = setInterval(() => {
			setCount((c) => c + increment);
		}, 1000);
		return () => {
			clearInterval(id);
		};
	}, [increment]);

	return (
		<>
			<h1>
				Counter: {count}
				<button onClick={() => setCount(0)}>Reset</button>
			</h1>
			<hr />
			<p>
				Every second, increment by:
				<button
					disabled={increment === 0}
					onClick={() => {
						setIncrement((i) => i - 1);
					}}
				>
					–
				</button>
				<b>{increment}</b>
				<button
					onClick={() => {
						setIncrement((i) => i + 1);
					}}
				>
					+
				</button>
			</p>
		</>
	);
}

export function TimerTwo() {
	const [count, setCount] = useState(0);
	const [increment, setIncrement] = useState(1);

	const onTick = useEffectEvent(() => {
		setCount((c) => c + increment);
	});

	useEffect(() => {
		const id = setInterval(() => {
			onTick();
		}, 1000);
		return () => {
			clearInterval(id);
		};
	}, []);

	return (
		<>
			<h1>
				Counter: {count}
				<button onClick={() => setCount(0)}>Reset</button>
			</h1>
			<hr />
			<p>
				Every second, increment by:
				<button
					disabled={increment === 0}
					onClick={() => {
						setIncrement((i) => i - 1);
					}}
				>
					–
				</button>
				<b>{increment}</b>
				<button
					onClick={() => {
						setIncrement((i) => i + 1);
					}}
				>
					+
				</button>
			</p>
		</>
	);
}

export function TimerThree() {
	const [count, setCount] = useState(0);
	const [increment, setIncrement] = useState(1);
	const [delay, setDelay] = useState(100);

	const onTick = useEffectEvent(() => {
		setCount((c) => c + increment);
	});

	useEffect(() => {
		const id = setInterval(() => {
			onTick();
		}, delay);
		return () => {
			clearInterval(id);
		};
	}, [delay]);

	return (
		<>
			<h1>
				Counter: {count}
				<button onClick={() => setCount(0)}>Reset</button>
			</h1>
			<hr />
			<p>
				Increment by:
				<button
					disabled={increment === 0}
					onClick={() => {
						setIncrement((i) => i - 1);
					}}
				>
					–
				</button>
				<b>{increment}</b>
				<button
					onClick={() => {
						setIncrement((i) => i + 1);
					}}
				>
					+
				</button>
			</p>
			<p>
				Increment delay:
				<button
					disabled={delay === 100}
					onClick={() => {
						setDelay((d) => d - 100);
					}}
				>
					–100 ms
				</button>
				<b>{delay} ms</b>
				<button
					onClick={() => {
						setDelay((d) => d + 100);
					}}
				>
					+100 ms
				</button>
			</p>
		</>
	);
}

const serverUrl = "https://localhost:1234";

function ChatRoom({ roomId, theme }: { roomId: string; theme: string }) {
	const onConnected = useEffectEvent((connectedRoomId: string) => {
		showNotification("Welcome to " + connectedRoomId, theme);
	});

	useEffect(() => {
		const connection = createConnection(serverUrl, roomId);
		connection.on("connected", () => {
			setTimeout(() => {
				onConnected(roomId);
			}, 2000);
		});
		connection.connect();
		return () => connection.disconnect();
	}, [roomId]);

	return <h1>Welcome to the {roomId} room!</h1>;
}

export function Chat() {
	const [roomId, setRoomId] = useState("general");
	const [isDark, setIsDark] = useState(false);
	return (
		<>
			<label>
				Choose the chat room:{" "}
				<select value={roomId} onChange={(e) => setRoomId(e.target.value)}>
					<option value="general">general</option>
					<option value="travel">travel</option>
					<option value="music">music</option>
				</select>
			</label>
			<label>
				<input type="checkbox" checked={isDark} onChange={(e) => setIsDark(e.target.checked)} />
				Use dark theme
			</label>
			<hr />
			<ChatRoom roomId={roomId} theme={isDark ? "dark" : "light"} />
		</>
	);
}
