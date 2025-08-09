import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import IntroScreen from "./IntroScreen";
import ProfileScreen from "./ProfileScreen";
import NeedsScreen from "./NeedsScreen";
import ContactScreen from "./ContactScreen";
import LoadingScreen from "./LoadingScreen";
import ResultsScreen from "./ResultsScreen";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";

type Screen = "intro" | "profile" | "needs" | "contact" | "loading" | "results";

interface FormData {
  profile?: any;
  needs?: any;
  contact?: any;
}

// Subtle liquid mouse effect
function createMouseTrail(e: MouseEvent) {
  const trail = document.createElement("div");
  trail.className = "mouse-trail-subtle";
  trail.style.left = e.clientX - 3 + "px";
  trail.style.top = e.clientY - 3 + "px";
  
  const container = document.getElementById("mouse-trail-container");
  if (container) {
    container.appendChild(trail);
    
    // Add liquid ripple effect on nearby elements
    const elements = document.querySelectorAll('.tech-button, .tech-chip');
    elements.forEach(element => {
      const rect = element.getBoundingClientRect();
      const distance = Math.sqrt(
        Math.pow(e.clientX - (rect.left + rect.width/2), 2) + 
        Math.pow(e.clientY - (rect.top + rect.height/2), 2)
      );
      
      if (distance < 150) {
        element.classList.add('liquid-effect');
        setTimeout(() => element.classList.remove('liquid-effect'), 600);
      }
    });
    
    setTimeout(() => trail.remove(), 800);
  }
}

export default function FastWizard() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("intro");
  const [formData, setFormData] = useState<FormData>({});
  const { toast } = useToast();

  // Add subtle mouse trail effect with throttling
  useEffect(() => {
    let lastTime = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const currentTime = Date.now();
      // Increased throttle for more subtle effect
      if (currentTime - lastTime > 100) {
        createMouseTrail(e);
        lastTime = currentTime;
      }
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Track time per screen for analytics
  useEffect(() => {
    const startTime = Date.now();
    return () => {
      const timeSpent = Date.now() - startTime;
      console.log(`Time on ${currentScreen}: ${timeSpent}ms`);
    };
  }, [currentScreen]);

  const submitMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch("/api/form-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Error al enviar el formulario");
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      // Store AI ideas in form data
      setFormData(prev => ({ ...prev, aiIdeas: data.aiIdeas }));
      setCurrentScreen("results");
      console.log("Form submitted successfully with AI ideas:", data.aiIdeas);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
      // Go back to contact screen on error
      setCurrentScreen("contact");
    },
  });

  const handleProfileNext = (data: any) => {
    setFormData(prev => ({ ...prev, profile: data }));
    setCurrentScreen("needs");
  };

  const handleNeedsNext = (data: any) => {
    setFormData(prev => ({ ...prev, needs: data }));
    setCurrentScreen("contact");
  };

  const handleContactNext = (data: any) => {
    const completeData = {
      ...formData.profile,
      ...formData.needs,
      ...data,
    };
    
    setFormData(prev => ({ ...prev, contact: data }));
    setCurrentScreen("loading");
    
    // Simulate AI processing with 5-second delay
    setTimeout(() => {
      submitMutation.mutate(completeData);
    }, 5000);
  };

  const handleRestart = () => {
    setFormData({});
    setCurrentScreen("intro");
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentScreen}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="min-h-screen"
      >
        {currentScreen === "intro" && (
          <IntroScreen onNext={() => setCurrentScreen("profile")} />
        )}
        
        {currentScreen === "profile" && (
          <ProfileScreen 
            onNext={handleProfileNext}
            onBack={() => setCurrentScreen("intro")}
          />
        )}
        
        {currentScreen === "needs" && (
          <NeedsScreen 
            onNext={handleNeedsNext}
            onBack={() => setCurrentScreen("profile")}
          />
        )}
        
        {currentScreen === "contact" && (
          <ContactScreen 
            onNext={handleContactNext}
            onBack={() => setCurrentScreen("needs")}
          />
        )}
        
        {currentScreen === "loading" && (
          <LoadingScreen 
            onComplete={() => setCurrentScreen("results")}
            showProgress={true}
            aiProcessing={true}
          />
        )}
        
        {currentScreen === "results" && (
          <ResultsScreen 
            formData={formData}
            onRestart={handleRestart}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}