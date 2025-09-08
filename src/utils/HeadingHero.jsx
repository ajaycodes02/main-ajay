import React, { useState, useEffect } from 'react';

function HeadingHero() {
  const roles = [
    { title: "Software Developer" },
    { title: "Web Developer" },
    { title: "React Developer" },
    { title: "MERN Stack Developer" },
    { title: "UI/UX Designer" },
  ];

  const [currentRoleIndex, setOnCurrentRoleIndex] = useState(0);
  const [currtext, setOnCurrentText] = useState('');
  const [isDeleting, setOnDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const current = roles[currentRoleIndex].title;

      if (!isDeleting) {
        // typing forward
        setOnCurrentText(current.substring(0, currtext.length + 1));

        if (currtext === current) {
          setOnDeleting(true);
          setTypingSpeed(1500); // pause before deleting
        }
      } else {
        // deleting faster than typing
        setOnCurrentText(current.substring(0, currtext.length - 1));

        if (currtext === '') {
          setOnDeleting(false);
          setOnCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(150); // reset to typing speed
        } else {
          setTypingSpeed(100); // faster delete
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currtext, isDeleting, currentRoleIndex, roles, typingSpeed]);

  return (
    <div className="absolute top-0 left-0 w-full bg-gray-900 py-4 flex justify-center">
      <h1 className="text-2xl md:text-4xl font-bold text-white">
        <span className="text-outline pb-1">{currtext}</span>
        <span className="inline-block h-6 md:h-10 w-0.5 bg-cyan-400 ml-1 animate-pulse"></span>
      </h1>
    </div>
  );
}

export default HeadingHero;
