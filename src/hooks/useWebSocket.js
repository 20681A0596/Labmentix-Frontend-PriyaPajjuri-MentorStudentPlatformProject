import { useEffect, useState } from "react";

import { createWebSocketClient }
    from "../services/websocketService";

export default function useWebSocket(enabled = false) {

    const [client, setClient] = useState(null);

    useEffect(() => {

        if (!enabled) return;

        const socketClient = createWebSocketClient();

        socketClient.activate();

        setClient(socketClient);

        return () => {

            socketClient.deactivate();

        };

    }, [enabled]);

    return client;
}