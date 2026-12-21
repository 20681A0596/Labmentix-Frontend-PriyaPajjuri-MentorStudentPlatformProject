import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

export function createWebSocketClient(callbacks = {}) {

    const client = new Client({

        webSocketFactory: () =>
            new SockJS(
                import.meta.env.VITE_WS_URL
            ),

        reconnectDelay: 5000,

        onConnect: () => {

            console.log("WebSocket Connected");

            callbacks.onConnect?.(client);
        },

        onStompError: (frame) => {

            console.error(
                "WebSocket Error:",
                frame.headers.message
            );

            callbacks.onError?.(frame.headers.message);
        }

    });

    return client;
}