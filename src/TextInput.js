import { useEffect, useState } from "react";

const TextInput = ({ percentage }) => {
  const [progressBar, setProgressBar] = useState(0);
  useEffect(() => {
    setTimeout(() => {
      setProgressBar(percentage);
    }, 300);
  }, [percentage]);
  return <div className="App"></div>;
};
export default TextInput;
