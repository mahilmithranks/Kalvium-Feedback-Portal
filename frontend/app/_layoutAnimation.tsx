"use client";

import { motion } from "framer-motion";

export default function LayoutAnimation() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full text-center py-5 text-3xl font-semibold text-[#FF2B51]"
    >
      Kalvium
    </motion.div>
  );
}
