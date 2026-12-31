import type { IconType } from "react-icons";
import { FiPlayCircle } from "react-icons/fi";
import {
  SiChakraui, SiConvex, SiExpress, SiFastapi, SiFirebase, SiFramer, SiGooglecloud, SiKeras, SiMongodb, SiMui, SiNextdotjs, SiNodedotjs, SiNumpy, SiOpencv, SiPostgresql,
  SiPython, SiReact, SiReactquery, SiRedux, SiScikitlearn, SiTailwindcss, SiTensorflow, SiTypescript, SiVercel, SiZod,
  SiPytest, SiJest, SiDocker, SiGithubactions, SiPandas, SiSqlalchemy, SiGooglebigquery, SiFlutter, SiCplusplus,
} from "react-icons/si";

/** The logo beside each tool, on the project cards and in the skills. */
export const ICONS = {
  "C and C++": SiCplusplus,
  "Chakra UI": SiChakraui,
  Convex: SiConvex,
  Express: SiExpress,
  FastAPI: SiFastapi,
  Firebase: SiFirebase,
  "Framer Motion": SiFramer,
  "Google Cloud": SiGooglecloud,
  Keras: SiKeras,
  "Material UI": SiMui,
  MongoDB: SiMongodb,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  NumPy: SiNumpy,
  OpenCV: SiOpencv,
  PostgreSQL: SiPostgresql,
  Python: SiPython,
  React: SiReact,
  "React Query": SiReactquery,
  "Redux Toolkit": SiRedux,
  "scikit-learn": SiScikitlearn,
  "Tailwind CSS": SiTailwindcss,
  TensorFlow: SiTensorflow,
  "TensorFlow.js": SiTensorflow,
  TypeScript: SiTypescript,
  Vercel: SiVercel,
  Zod: SiZod,
  pytest: SiPytest,
  Jest: SiJest,
  Playwright: FiPlayCircle,
  Docker: SiDocker,
  "GitHub Actions": SiGithubactions,
  pandas: SiPandas,
  SQLAlchemy: SiSqlalchemy,
  BigQuery: SiGooglebigquery,
  Flutter: SiFlutter,
} satisfies Record<string, IconType>;

export type Tool = keyof typeof ICONS;
