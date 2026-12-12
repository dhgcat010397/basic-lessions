import { useState } from "react";
import "./../App.css";
import TabButton from "./../components/buttons/TabButton";

function TabComponent({ data }) {
  const [activeTab, setActiveTab] = useState();

  const handleTabSelect = (tab) => {
    setActiveTab(data[tab]);
  };

  let tabContent = <p>Select a tab to see the content.</p>;
  if (activeTab) {
    tabContent = (
      <>
        <h3>{activeTab.title}</h3>
        <p>{activeTab.desc}</p>
        <pre>
          <code>{activeTab.code}</code>
        </pre>
      </>
    );
  }

  return (
    <>
      <section id="examples">
        <h2>Examples</h2>
        <p>Explore more resources to continue your React journey.</p>
        <menu>
          <TabButton
            label="Components"
            onClick={() => handleTabSelect("components")}
            isSelected={activeTab === data["components"]}
          />
          <TabButton
            label="JSX"
            onClick={() => handleTabSelect("jsx")}
            isSelected={activeTab === data["jsx"]}
          />
          <TabButton
            label="Props"
            onClick={() => handleTabSelect("props")}
            isSelected={activeTab === data["props"]}
          />
          <TabButton
            label="State"
            onClick={() => handleTabSelect("state")}
            isSelected={activeTab === data["state"]}
          />
        </menu>
        {/* <TabContent>{activeTab}</TabContent> */}
        {/* {!activeTab && <p>Select a tab to see the content.</p>}
        {activeTab && (
          <div id="tab-content">
            <h3>{activeTab.title}</h3>
            <p>{activeTab.desc}</p>
            <pre>
              <code>{activeTab.code}</code>
            </pre>
          </div>
        )} */}
        <div id="tab-content">{tabContent}</div>
      </section>
    </>
  );
}

export default TabComponent;
