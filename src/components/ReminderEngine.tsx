import { useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase";

export default function ReminderEngine() {

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 🔊 PLAY SOUND
  const playSound = () => {
    if (audioRef.current) return; // prevent multiple alarms

    const audio = new Audio("/alarm.wav"); // ✅ use mp3
    audio.loop = true;
    audio.volume = 1;

    audio.play()
      .then(() => console.log("🔊 Alarm playing"))
      .catch((err) => console.log("❌ Audio blocked:", err));

    audioRef.current = audio;
  };

  // 🛑 STOP SOUND
  const stopSound = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
      console.log("🛑 Alarm stopped");
    }
  };

  useEffect(() => {

    const interval = setInterval(async () => {

      const { data, error } = await supabase
        .from("reminders")
        .select("*");

      if (error) {
        console.log("❌ Fetch error:", error);
        return;
      }

      if (!data) return;

      const now = new Date();

      data.forEach((task) => {
        if (task.completed) return;

        const taskTime = new Date(`${task.date}T${task.time}`);
        const diff = taskTime.getTime() - now.getTime();

        // ✅ PERFECT TRIGGER WINDOW
        if (diff <= 5000 && diff >= -10000) {

          console.log("🔔 Trigger:", task.title);

          // 🔔 Notification (may fail silently)
          if (Notification.permission === "granted") {
            new Notification("⏰ Reminder", {
              body: task.title,
            });
          }

          // 🔊 Sound
          playSound();

          // 🔥 SEND FULL DATA (IMPORTANT FIX)
          window.dispatchEvent(
            new CustomEvent("reminderTriggered", {
              detail: {
                title: task.title,
                stop: stopSound, // ✅ PASS STOP FUNCTION
              },
            })
          );

          // ✅ Mark completed
          supabase
            .from("reminders")
            .update({ completed: true })
            .eq("id", task.id);
        }
      });

    }, 5000);

    return () => clearInterval(interval);

  }, []);

  return null;
}