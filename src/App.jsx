import "./App.css";
import FixReconectingOnEveryKeyStroke from "./Components/FixReconectingOnEveryKeyStroke";
import SwitchSyncronizationOnAndOf from "./Components/SwitchSyncronizationOnAndOf";
import InvestigateStaleValueBug from "./Components/InvestigateStaleValueBug";
import FixConnectionSwitch from "./Components/FixConnectionSwitch";
import PapulateChainOfSelectBoxes from "./Components/PapulateChainOfSelectBoxes";
function App() {
  return (
    <>
      <h1>Lifecycle of Reactive Effects</h1>
      <FixReconectingOnEveryKeyStroke />
      <SwitchSyncronizationOnAndOf />
      <InvestigateStaleValueBug />
      <FixConnectionSwitch />
      <PapulateChainOfSelectBoxes />
    </>
  );
}

export default App;
