import { redisSubscriber } from "../redis";
import { broadcast } from "../ws/wsServer";
import { log } from "../utils/logger";

export async function subscribeToProductEvents() {
interface ProductEvent {
    type: string;
    payload: unknown;
    [key: string]: unknown;
}

await redisSubscriber.subscribe("product-events", (message: string) => {
    const event: ProductEvent = JSON.parse(message);
    log("Event received:", event);

    broadcast(event);
});
}
