import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../../styles/home.css";

function Home() {
  const navigate = useNavigate();
  const [videos, setVideos] = useState([]);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const videoRefs = useRef([]);
  const containerRef = useRef(null);

  // Fetch videos from backend
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/food");
        setVideos(response.data);
      } catch (error) {
        console.error("Error fetching videos:", error);
        // Mock data for development
        setVideos([
          {
            _id: "1",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            description:
              "Delicious homemade pasta with authentic Italian sauce and fresh basil leaves",
            storeName: "Pasta Paradise",
            partnerId: "partner1",
          },
          {
            _id: "2",
            videoUrl: "https://www.w3schools.com/html/movie.mp4",
            description:
              "Fresh sushi rolls made daily with premium ingredients",
            storeName: "Sushi Express",
            partnerId: "partner2",
          },
          {
            _id: "3",
            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
            description: "Grilled burgers with special house sauce",
            storeName: "Burger Hub",
            partnerId: "partner3",
          },
        ]);
      }
    };

    fetchVideos();
  }, []);

  // Handle video play/pause on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch((err) => console.log("Video play error:", err));
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.7 }
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => {
      videoRefs.current.forEach((video) => {
        if (video) observer.unobserve(video);
      });
    };
  }, [videos]);

  const handleVisitStore = (partnerId, storeName) => {
    console.log(`Visiting store: ${storeName}, Partner ID: ${partnerId}`);
    // Navigate to store page (you can create this route later)
    // navigate(`/store/${partnerId}`);
    alert(`Visiting ${storeName}`);
  };

  return (
    <div className="home-container" ref={containerRef}>
      {videos.map((video, index) => (
        <div key={video._id} className="video-section">
          <video
            ref={(el) => (videoRefs.current[index] = el)}
            className="video-player"
            src={video.videoUrl}
            loop
            playsInline
            muted
          />

          <div className="video-overlay">
            <div className="video-info">
              <p className="video-description">{video.description}</p>
              <button
                className="visit-store-button"
                onClick={() =>
                  handleVisitStore(video.partnerId, video.storeName)
                }
              >
                Visit Store
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
