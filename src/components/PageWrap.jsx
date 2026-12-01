import { motion } from "framer-motion";

// Short cross-fade between routes. The first load renders instantly (no preloader).
export default function PageWrap({ children }) {
  return (
    <motion.main
      id="main"
      className="page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.22, ease: "easeOut" } }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
    >
      {children}
    </motion.main>
  );
}
