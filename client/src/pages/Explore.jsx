import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSuggestedUsers } from "../services/matchService";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Sparkles, MapPin, Briefcase, ArrowRight, Brain, Award, Users } from "lucide-react";

// Get user initials for beautiful placeholder avatar
const getInitials = (name) => {
  if (!name) return "";
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
};

// Modern Skeleton loader card for premium feel
const SkeletonCard = () => (
  <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-md animate-pulse flex flex-col justify-between min-h-[320px] h-auto">
    <div>
      <div className="flex items-center justify-center p-3 mb-2">
        <div className="w-16 h-16 rounded-full bg-slate-200" />
      </div>
      
      {/* Name and details area */}
      <div className="pb-3 text-center">
        <div className="h-4.5 bg-slate-200 rounded w-2/3 mx-auto" />
        <div className="h-3.5 bg-slate-200 rounded w-1/2 mx-auto mt-2" />
      </div>
      
      {/* Match Score Indicator area */}
      <div className="py-3 border-t border-slate-100">
        <div className="flex justify-between items-center mb-1.5">
          <div className="h-3 bg-slate-200 rounded w-1/4" />
          <div className="h-3 bg-slate-200 rounded w-1/8" />
        </div>
        <div className="h-1.5 bg-slate-200 rounded-full w-full" />
      </div>

      {/* Shared Skills Tags area */}
      <div className="py-3 border-t border-slate-100">
        <div className="flex flex-wrap gap-1.5">
          <div className="h-5 bg-slate-200 rounded-full w-12" />
          <div className="h-5 bg-slate-200 rounded-full w-16" />
        </div>
      </div>
    </div>
    
    {/* View Profile Button area */}
    <div className="pt-3 border-t border-slate-100">
      <div className="h-9 bg-slate-200 rounded-lg w-full" />
    </div>
  </div>
);

const Explore = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSuggestions();
  }, []);

  const fetchSuggestions = async () => {
    try {
      const data = await getSuggestedUsers();
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Framer Motion Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 15,
      },
    },
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-10 md:px-12 md:py-14 text-slate-800">
        {/* Header Skeleton */}
        <div className="mb-8 animate-pulse">
          <div className="h-9 bg-slate-200 rounded w-1/3" />
        </div>
        {/* Cards Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 md:px-12 md:py-14 text-slate-800">
      {/* Premium Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl flex items-center gap-3">
          Smart Match Explorer
        </h1>
      </motion.div>

      {users.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16 bg-white rounded-2xl border border-slate-100 shadow-sm"
        >
          <Users className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-950">No matches found</h3>
          <p className="text-slate-500 mt-1">Try updating your skills in profile settings to find matches.</p>
        </motion.div>
      ) : (
        /* Grid with Framer Motion */
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {users.map((user) => {
            const score = user.matchScore || 0;
            // Classify match strength for visual styles
            const getMatchTier = (pct) => {
              if (pct >= 80) return {
                color: "text-emerald-600 bg-emerald-50 border-emerald-100",
                barColor: "bg-gradient-to-r from-emerald-500 to-teal-500",
                badge: "Excellent Match",
                ring: "ring-emerald-400/30"
              };
              if (pct >= 60) return {
                color: "text-blue-600 bg-blue-50 border-blue-100",
                barColor: "bg-gradient-to-r from-blue-500 to-indigo-500",
                badge: "Strong Match",
                ring: "ring-blue-400/30"
              };
              return {
                color: "text-amber-600 bg-amber-50 border-amber-100",
                barColor: "bg-gradient-to-r from-amber-500 to-orange-500",
                badge: null,
                ring: "ring-amber-400/30"
              };
            };
            const tier = getMatchTier(score);

            return (
              <motion.div
                key={user._id}
                variants={itemVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[320px] h-auto relative overflow-hidden group"
              >
                {/* Visual Glassmorphic Top Background Decorator */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-80 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Profile Avatar / Initials container */}
                  <div className="flex items-center justify-center p-3 mb-2">
                    <div className="relative w-16 h-16">
                      {user.profilePic ? (
                        <img
                          src={user.profilePic}
                          alt={user.fullName}
                          className={`w-full h-full rounded-full object-cover shadow-md ring-4 ${tier.ring} transition duration-300 group-hover:scale-105`}
                        />
                      ) : (
                        <div className={`w-full h-full rounded-full flex items-center justify-center bg-gradient-to-tr from-blue-600 to-indigo-600 text-white text-xl font-semibold shadow-md ring-4 ${tier.ring} transition duration-300 group-hover:scale-105`}>
                          {getInitials(user.fullName)}
                        </div>
                      )}
                      <span className="absolute bottom-0 right-0 p-1 bg-white rounded-full shadow-md border border-slate-100">
                        <Brain className="w-3 h-3 text-indigo-600" />
                      </span>
                    </div>
                  </div>

                  {/* Name and Basic details */}
                  <div className="pb-3 text-center">
                    <h2 className="text-base font-bold text-slate-800 tracking-tight line-clamp-1 group-hover:text-blue-600 transition-colors">
                      {user.fullName}
                    </h2>

                    <div className="mt-1 flex flex-col items-center gap-0.5">
                      <p className="text-slate-500 text-xs flex items-center justify-center gap-1.5 line-clamp-1 max-w-full">
                        <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        {user.headline || "Explorer & Collaborator"}
                      </p>
                      <p className="text-slate-400 text-[10px] flex items-center justify-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                        {user.location || "Remote / Global"}
                      </p>
                    </div>
                  </div>

                  {/* Match Score Indicator */}
                  <div className="py-3 border-t border-slate-100/80">
                    <div className="flex items-center justify-between text-[11px] font-semibold mb-1.5">
                      <span className="text-slate-500 flex items-center gap-1">
                        <Award className="w-3 text-indigo-500 shrink-0" />
                        Match Score
                      </span>
                      {tier.badge && (
                        <span className={`px-2.5 py-1 rounded-full border text-[9px] font-bold uppercase tracking-wider ${tier.color}`}>
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${score}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className={`h-full rounded-full ${tier.barColor}`}
                        />
                      </div>
                      <span className="font-extrabold text-[11px] text-slate-700 shrink-0">
                        {score}%
                      </span>
                    </div>
                  </div>

                  {/* Shared Skills Tags */}
                  <div className="py-3 border-t border-slate-100/80">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Common Skills
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {user.commonSkills && user.commonSkills.length > 0 ? (
                        user.commonSkills.map((skill) => (
                          <span
                            key={skill}
                            className="bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 px-2.5 py-1 rounded-lg text-[10px] font-medium border border-slate-100 hover:border-indigo-100 transition-colors"
                          >
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-[10px] text-slate-400 italic">No overlapping skills listed</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* View Profile Action Link */}
                <div className="pt-3 border-t border-slate-100/80">
                  <Link
                    to={`/profile/${user._id}`}
                    className="w-full flex items-center justify-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-2 px-3 text-xs rounded-xl shadow-sm hover:shadow-md transition-all duration-200 group/btn"
                  >
                    View Profile
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
};

export default Explore;