import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ExtensionSlot } from '@openmrs/esm-framework';
import { basePath, dashboardPath, spaRoot } from './constants';
import styles from './root.scss';

function AmrsAppShell() {
  return (
    <div className={styles.shellWrapper}>
      <BrowserRouter basename={spaRoot}>
        <Routes>
          <Route
            path={basePath}
            element={
              <div className={styles.dashboardContainer}>
                AMRS App Shell base
                <ExtensionSlot name="amrs-dashboard-clinic-dashboard-slot-1" />
              </div>
            }
          />
          <Route
            path={dashboardPath}
            element={
              <div className={styles.dashboardContainer}>
                AMRS App Shell dashboard
                <ExtensionSlot name="amrs-dashboard-clinic-dashboard-slot" />
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default AmrsAppShell;

