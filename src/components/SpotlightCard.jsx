import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

function SpotlightCard({ children, className = "", ...props }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();

    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      {/* Spotlight */}

      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              rgba(59,130,246,.25),
              transparent 70%
            )
          `,
        }}
      />

      {children}
    </motion.div>
  );
}

export default SpotlightCard;