const fs = require("fs");
const path = require("path");
const { SMTPServer } = require("smtp-server");

const OUT = path.join(__dirname, ".smtp-messages.jsonl");
fs.writeFileSync(OUT, "");

const server = new SMTPServer({
  authOptional: true,
  disabledCommands: ["STARTTLS"],
  logger: false,
  onAuth(auth, _session, callback) {
    callback(null, { user: auth.username });
  },
  onData(stream, session, callback) {
    let data = "";
    stream.on("data", (chunk) => {
      data += chunk;
    });
    stream.on("end", () => {
      const record = {
        from: session.envelope.mailFrom && session.envelope.mailFrom.address,
        to: session.envelope.rcptTo.map((r) => r.address),
        data,
      };
      fs.appendFileSync(OUT, JSON.stringify(record) + "\n");
      console.log("SMTP received ->", record.to.join(","));
      callback();
    });
  },
  onError(err) {
    console.log("SMTP error:", err.message);
  },
});

server.listen(2525, "127.0.0.1", () => {
  console.log("Mock SMTP listening on 127.0.0.1:2525");
});
