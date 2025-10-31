function MessageBubble({ text }) {
    return (
        <div className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg text-sm self-end max-w-[80%] ml-auto">
            {text}
        </div>
    );
}
export default MessageBubble
