"use client";

import { motion, Variants } from "framer-motion";
import { ArrowLeft, Shield, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";



const AuthLayout = ({ children }: { children : React.ReactNode}) => {
  const pathname = usePathname();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { 
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1],
        },
    },
    };

  const floatingShapeVariants: Variants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const rotatingShapeVariants: Variants = {
    animate: {
      rotate: [0, 360],
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  if (pathname.startsWith("/user-profile")) {
    return (
      <main className="min-h-screen flex flex-col gap-10 items-center justify-center">
        {children}
      </main>
    )
  }
  

  return (
    <div className="min-h-screen flex bg-white overflow-hidden">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 relative overflow-hidden justify-center items-center p-12">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            variants={floatingShapeVariants}
            animate="animate"
            className="absolute top-20 left-10 w-64 h-64 rounded-full bg-white/10 blur-3xl"
          />

          <motion.div
            variants={rotatingShapeVariants}
            animate="animate"
            className="absolute bottom-40 right-20 w-48 h-48 rounded-3xl bg-white/5 blur-2xl"
          />

          <motion.div
            variants={floatingShapeVariants}
            animate="animate"
            className="absolute top-1/2 right-10 w-32 h-32 rounded-full bg-orange-300/20 blur-2xl"
            style={{ animationDelay: "1s" }}
          />

          <motion.div
            variants={floatingShapeVariants}
            animate="animate"
            className="absolute -bottom-20 left-1/3 w-80 h-80 rounded-full bg-gradient-to-t from-purple-400/20 to-transparent blur-3xl"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-md text-white"
        >

            <div className="">
              <Image 
                src="/images/logo.png"
                alt="Dental Illustration"
                width={300}
                height={300}
                className="mb-8"
                priority
              />
            </div>

          {/* Heading */}
          <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-6 leading-tight">
            Gérez votre cabinet dentaire <span className="text-orange-300">efficacement</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg text-white/80 mb-8 leading-relaxed"
          >
            Une plateforme moderne pour simplifier la gestion de vos patients, rendez-vous et
            traitements.
          </motion.p>

          <motion.div variants={itemVariants} className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-orange-300" />
            <span className="text-white/90 font-medium">
              Utilisé par plus de 500 cabinets dentaires
            </span>
          </motion.div>
        </motion.div>
      </div>

      <div className="w-full lg:w-1/2 flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:hidden p-6 border-b border-gray-200/50 backdrop-blur-sm"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              DentalCare
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 flex items-center justify-center p-6 lg:p-12"
        >
          {children}
        </motion.div>
      </div>
    </div>
  )
}

export default AuthLayout