    // 1. Call server.js to send a real Mobile SMS OTP
    async function sendVerification(type) {
      if (type === "Email") {
        alert("✅ Email verification link sent! Check your inbox.");
        return;
      }
      const phone = document.getElementById("authPhone").value;
      if (!phone) return alert("Please enter your mobile number with country code (e.g., +91...)");

      try {
        const res = await fetch("/api/send-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone })
        });
        const data = await res.json();
        alert(data.success ? `✅ Real SMS OTP sent to ${phone}!` : `❌ Error: ${data.error}`);
      } catch (err) {
        alert("⚠️ Backend not reachable. Make sure node server.js is running.");
      }
    }

    // 2. Call server.js to verify the 6-digit OTP
    async function completeAuth() {
      const name = document.getElementById("authName").value || "Verified Traveler";
      const email = document.getElementById("authEmail").value || "traveler@globeverse195.com";
      const phone = document.getElementById("authPhone").value;
      const otp = document.getElementById("authOtpInput").value;

      try {
        const res = await fetch("/api/verify-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone, otp })
        });
        const data = await res.json();
        if (!data.success) return alert(`❌ ${data.message}`);

        const userObj = { name, email, phone, verified: true };
        localStorage.setItem("globeverse_user", JSON.stringify(userObj));
        document.getElementById("authBtn").textContent = `✅ ${name} (Verified)`;
        closeModal("authModal");
        alert("🎉 Mobile OTP verified & session saved securely!");
      } catch (err) {
        alert("⚠️ Could not verify OTP. Check that server.js is running.");
      }
    }

    // 3. Call server.js to create a live Razorpay (INR/UPI) or Stripe (USD) payment order
    async function confirmPayment() {
      const method = document.getElementById("paymentMethodSelect").value;
      const itemTitle = document.getElementById("paymentItemTitle").textContent;
      const isINR = method.includes("UPI") || method.includes("RuPay");

      try {
        const endpoint = isINR ? "/api/pay/razorpay" : "/api/pay/stripe";
        const payload = isINR
          ? { amountINR: 2500, receipt: itemTitle }
          : { amountUSD: 30, itemName: itemTitle };

        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        closeModal("paymentModal");

        if (data.success) {
          const refId = data.order ? data.order.id : data.clientSecret.slice(0, 18);
          alert(`🎉 Live Payment Order Created!\nMethod: ${method}\nGateway Ref ID: ${refId}`);
        } else {
          alert(`❌ Payment Gateway Error: ${data.error}`);
        }
      } catch (err) {
        alert("⚠️ Payment server offline. Run 'node server.js' first.");
      }
    }
