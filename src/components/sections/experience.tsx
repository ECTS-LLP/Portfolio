import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Briefcase,
  ChevronDown,
  ChevronUp,
  Target,
  Lightbulb,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import { sharedAnimationVariants } from '@/lib/animation-variants';

interface CaseStudy {
  id: string;
  company: string;
  role: string;
  duration: string;
  type: 'work' | 'project' | 'freelance';
  problem: string;
  solution: string;
  impact: string[];
  techStack: string[];
  challenges: { title: string; solution: string }[];
}

const caseStudies: CaseStudy[] = [
  {
    id: 'iwrs',
    company: 'Interactive Web Randomization System',
    role: 'Full-Stack Developer',
    duration: '2024',
    type: 'project',
    problem:
      'Clinical trials require unbiased randomization of participants to treatment groups, but existing solutions were either expensive, complex to set up, or lacked proper audit trails for regulatory compliance.',
    solution:
      'Built a web-based IWRS platform with real-time randomization algorithms, comprehensive audit logging, and role-based access control. Implemented stratified randomization to ensure balanced treatment groups.',
    impact: [
      'Reduced randomization time by 80% compared to manual processes',
      'Achieved 100% audit trail compliance for regulatory requirements',
      'Supported multiple randomization schemes including block and stratified',
    ],
    techStack: ['Next.js', 'MongoDB', 'Tailwind CSS', 'NextAuth.js'],
    challenges: [
      {
        title: 'Ensuring true randomness while maintaining reproducibility',
        solution:
          'Implemented cryptographically secure random number generation with seed preservation for audit purposes',
      },
      {
        title: 'Complex role-based permissions for different study personnel',
        solution:
          'Built a flexible RBAC system with NextAuth.js that supported custom roles per study',
      },
    ],
  },
  {
    id: 'erp',
    company: 'Enterprise Resource Planning System',
    role: 'Full-Stack Developer',
    duration: '2024',
    type: 'project',
    problem:
      'Educational institutions struggled with fragmented systems for managing students, staff, attendance, and resources, leading to data inconsistencies and administrative overhead.',
    solution:
      'Developed a unified ERP platform (SkoolMate) with modules for student management, attendance tracking, grade management, and resource allocation. Built with a focus on scalability and ease of use.',
    impact: [
      'Consolidated 5+ separate systems into one unified platform',
      'Reduced administrative data entry time by 60%',
      'Improved data accuracy with real-time validation',
    ],
    techStack: ['Next.js', 'PostgreSQL', 'Tailwind CSS', 'shadcn/ui'],
    challenges: [
      {
        title: 'Migrating data from legacy systems without downtime',
        solution:
          'Created incremental migration scripts with rollback capability and parallel running period',
      },
      {
        title: 'Handling concurrent users during peak registration periods',
        solution:
          'Implemented connection pooling and optimistic locking for database operations',
      },
    ],
  },
  {
    id: 'algo-visualizer',
    company: 'Algorithm Visualizer',
    role: 'Frontend Developer',
    duration: '2024',
    type: 'project',
    problem:
      'Computer science students often struggle to understand complex algorithms through static code or textbook diagrams, making it difficult to grasp concepts like sorting, searching, and graph traversals.',
    solution:
      'Created an interactive visualization tool that animates algorithm execution step-by-step. Users can adjust speed, input custom data, and see how different algorithms compare in real-time.',
    impact: [
      'Helped 500+ students visualize and understand algorithms',
      'Reduced average learning time for sorting algorithms by 40%',
      'Featured animations for 10+ classic algorithms',
    ],
    techStack: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
    challenges: [
      {
        title: 'Smooth animations while maintaining algorithm accuracy',
        solution:
          'Used requestAnimationFrame with state snapshots to decouple visualization from execution',
      },
      {
        title: 'Making complex algorithms accessible to beginners',
        solution:
          'Added step-by-step explanations and color-coded visual cues for each operation',
      },
    ],
  },
  {
    id: 'medibuddy',
    company: 'MediBuddy - Medicine Recommendation System',
    role: 'ML Developer',
    duration: '2024',
    type: 'project',
    problem:
      'Patients often need alternative medications due to availability, cost, or side effects, but finding suitable alternatives requires medical expertise and time-consuming research.',
    solution:
      'Built an ML-powered recommendation system using collaborative filtering and content-based algorithms. The system suggests alternative medicines based on active ingredients, therapeutic class, and user reviews.',
    impact: [
      'Achieved 85% accuracy in medicine similarity matching',
      'Processed database of 10,000+ medicines',
      'Reduced time to find alternatives from hours to seconds',
    ],
    techStack: ['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'NumPy'],
    challenges: [
      {
        title: 'Handling sparse user interaction data',
        solution:
          'Combined collaborative filtering with content-based features to address cold-start problems',
      },
      {
        title: 'Ensuring recommendations are medically appropriate',
        solution:
          'Incorporated drug interaction checks and contraindication warnings in the recommendation pipeline',
      },
    ],
  },
];

const cardVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100, damping: 15 },
  },
};

const expandVariants = {
  hidden: { height: 0, opacity: 0 },
  visible: {
    height: 'auto',
    opacity: 1,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  exit: {
    height: 0,
    opacity: 0,
    transition: { duration: 0.2, ease: 'easeIn' },
  },
};

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getTypeColor = (type: CaseStudy['type']) => {
    switch (type) {
      case 'work':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'project':
        return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'freelance':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      default:
        return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  return (
    <section id="experience" className="scroll-mt-16 py-16">
      <motion.div
        className="space-y-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={sharedAnimationVariants.containerVariants}
      >
        {/* Section Header */}
        <div className="space-y-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2"
          >
            <Briefcase className="h-6 w-6 text-primary" />
            <h2 className="text-4xl font-bold tracking-tight">Case Studies</h2>
          </motion.div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Deep dives into my key projects - exploring the problems I solved,
            the solutions I built, and the impact I created.
          </p>
        </div>

        {/* Case Study Cards */}
        <div className="space-y-6">
          {caseStudies.map((study) => (
            <motion.div key={study.id} variants={cardVariants}>
              <Card className="relative overflow-hidden border bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-shadow duration-300 hover:shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 opacity-50" />

                <div className="relative p-6">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-xl font-bold">{study.company}</h3>
                        <Badge
                          variant="outline"
                          className={getTypeColor(study.type)}
                        >
                          {study.type.charAt(0).toUpperCase() + study.type.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground">
                        {study.role} &middot; {study.duration}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleExpand(study.id)}
                      className="self-start"
                      aria-expanded={expandedId === study.id}
                      aria-controls={`case-study-${study.id}`}
                    >
                      {expandedId === study.id ? (
                        <>
                          <ChevronUp className="h-4 w-4 mr-1" />
                          Collapse
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-4 w-4 mr-1" />
                          Expand
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Problem Statement - Always Visible */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-500/10">
                      <Target className="h-4 w-4 text-red-500" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-red-500 mb-1">
                        The Problem
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {study.problem}
                      </p>
                    </div>
                  </div>

                  {/* Expandable Content */}
                  <AnimatePresence>
                    {expandedId === study.id && (
                      <motion.div
                        id={`case-study-${study.id}`}
                        variants={expandVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="overflow-hidden"
                      >
                        {/* Solution */}
                        <div className="flex items-start gap-3 mb-4">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10">
                            <Lightbulb className="h-4 w-4 text-blue-500" />
                          </div>
                          <div>
                            <p className="font-medium text-sm text-blue-500 mb-1">
                              The Solution
                            </p>
                            <p className="text-muted-foreground text-sm">
                              {study.solution}
                            </p>
                          </div>
                        </div>

                        {/* Impact */}
                        <div className="flex items-start gap-3 mb-4">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-500/10">
                            <TrendingUp className="h-4 w-4 text-green-500" />
                          </div>
                          <div>
                            <p className="font-medium text-sm text-green-500 mb-1">
                              The Impact
                            </p>
                            <ul className="space-y-1">
                              {study.impact.map((item, index) => (
                                <li
                                  key={index}
                                  className="text-muted-foreground text-sm flex items-start gap-2"
                                >
                                  <span className="text-green-500 mt-1">
                                    &bull;
                                  </span>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Challenges */}
                        <div className="flex items-start gap-3 mb-4">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500/10">
                            <Wrench className="h-4 w-4 text-orange-500" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-sm text-orange-500 mb-2">
                              Key Challenges & Solutions
                            </p>
                            <div className="space-y-3">
                              {study.challenges.map((challenge, index) => (
                                <div
                                  key={index}
                                  className="bg-muted/30 rounded-lg p-3"
                                >
                                  <p className="text-sm font-medium mb-1">
                                    {challenge.title}
                                  </p>
                                  <p className="text-muted-foreground text-sm">
                                    {challenge.solution}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Tech Stack - Always Visible */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                    {study.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
