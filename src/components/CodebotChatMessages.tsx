"use client";

import { ICodebotChatMessage } from "@/types/types";
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export function CodebotChatMessagesComponent({ codebotChatMessages }: { codebotChatMessages: ICodebotChatMessage[] }) {
    return (
        <div className="flex h-full min-h-0 flex-col p-4">
            <div className="min-h-0 flex-1 overflow-y-auto">
                <div className="flex flex-col gap-4">
                {codebotChatMessages.length > 0 ? (
                    codebotChatMessages.map((message) => (
                        <div key={message.codebotMessageId} className="flex flex-col gap-3">
                            {/* User Message */}
                            <div className="flex justify-end">
                                <div className="bg-blue-500 text-white rounded-lg px-4 py-2 max-w-xs md:max-w-md lg:max-w-lg wrap-break-word">
                                    <p className="text-sm">{message.prompt}</p>
                                </div>
                            </div>

                            {/* Bot Message */}
                            <div className="flex justify-start">
                                <div className="bg-bg_secondary text-text rounded-lg px-4 py-2 max-w-xs md:max-w-md lg:max-w-lg wrap-break-word">
                                    <Markdown remarkPlugins={[remarkGfm]}>
                                        {message.response}
                                    </Markdown>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-text text-sm text-center mt-8">No messages found</p>
                )}
                </div>
            </div>
            {/* Query input chat box */}
            <div className=" border-t border-border_primary bg-bg_primary pt-4">
                <input type="text" placeholder="Type your message..." className="border text-white placeholder:text-white border-gray-300 w-full rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-white" />
            </div>
        </div>
    )
}