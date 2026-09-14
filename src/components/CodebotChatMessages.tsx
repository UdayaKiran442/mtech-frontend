"use client";

import { ICodebotChatMessage } from "@/types/types";

export function CodebotChatMessagesComponent({ codebotChatMessages }: { codebotChatMessages: ICodebotChatMessage[] }) {
    return (
        <div>
            {codebotChatMessages.length > 0 ? (
                codebotChatMessages.map((message) => (
                    <div key={message.codebotMessageId} className="flex flex-col gap-2 mt-4 p-2 bg-bg_secondary">
                        <p className="text-text text-sm">Prompt: {message.prompt}</p>
                        <p className="text-text text-sm">Response: {message.response}</p>
                    </div>
                ))
            ) : (
                <p className="text-text text-sm mt-4">No messages found</p>
            )}
        </div>
    )
}