// // src/App.jsx  (or any component)
// export default function TailwindTest() {
//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center">
//       <div className="bg-white rounded-2xl shadow-lg p-10 text-center space-y-4">
//         <h1 className="text-3xl font-bold text-green-600">✅ Tailwind is Working!</h1>
//         <p className="text-gray-500 text-sm">If you see styled text and a card, you're good to go.</p>
//         <div className="flex gap-3 justify-center">
//           <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-medium">Green</span>
//           <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">Blue</span>
//           <span className="bg-red-100 text-red-700 px-4 py-1 rounded-full text-sm font-medium">Red</span>
//         </div>
//       </div>
//     </div>
//   )
// }

import {
  RouterProvider,
} from "react-router-dom";

import router from "./routes/AppRoutes";

function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App;