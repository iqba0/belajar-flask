    async function sendMessage() {
      const userInput = document.getElementById("message").value;
      const chatBox = document.getElementById("chat");

      // tampilkan pesan user
      const userMsg = document.createElement("div");
      userMsg.className = "message user";
      userMsg.innerText = userInput;
      chatBox.appendChild(userMsg);

      // tampilkan pesan bot (kosong dulu)
      const botMsg = document.createElement("div");
      botMsg.className = "message bot";
      botMsg.innerText = "⏳ Loading...";
      chatBox.appendChild(botMsg);

      const response = await fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userInput })
      });

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let text = "";

      botMsg.innerText = ""; // reset loading

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        botMsg.innerText = text;
        chatBox.scrollTop = chatBox.scrollHeight; // auto scroll ke bawah
      }

      document.getElementById("message").value = "";
    }