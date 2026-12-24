import {
  MessageGroup,
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
  MessageFooter,
} from "@/registry/ui/message";
export function Preview() {
  return (
    <MessageGroup>
      <Message>
        <MessageAvatar>RK</MessageAvatar>
        <MessageContent>
          <MessageHeader>Rei Kim</MessageHeader>
          <p>The preview is online.</p>
          <MessageFooter>Just now</MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  );
}
export const usage = `import {
  MessageGroup,
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
  MessageFooter,
} from "@/components/neoncite/message";
export function Demo() {
  return (
    <MessageGroup>
      <Message>
        <MessageAvatar>RK</MessageAvatar>
        <MessageContent>
          <MessageHeader>Rei Kim</MessageHeader>
          <p>The preview is online.</p>
          <MessageFooter>Just now</MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  );
}
`;
