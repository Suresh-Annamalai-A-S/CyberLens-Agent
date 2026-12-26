import { AppShell } from './components/AppShell';
import { EvidenceModal } from './components/EvidenceModal';
import { OperationDrawer } from './components/OperationDrawer';
import { AssessmentScreen } from './screens/AssessmentScreen';
import { ConceptOverviewScreen } from './screens/ConceptOverviewScreen';
import { CorrelationReviewScreen } from './screens/CorrelationReviewScreen';
import { DossierScreen } from './screens/DossierScreen';
import { DuplicateDetectionScreen } from './screens/DuplicateDetectionScreen';
import { EvidenceRegisterScreen } from './screens/EvidenceRegisterScreen';
import { ExtractionScreen } from './screens/ExtractionScreen';
import { IndicatorRegisterScreen } from './screens/IndicatorRegisterScreen';
import { IntakeScreen } from './screens/IntakeScreen';
import { IntelQueueScreen } from './screens/IntelQueueScreen';
import { OfficerAccessPortal } from './screens/OfficerAccessPortal';
import { OfficerReviewScreen } from './screens/OfficerReviewScreen';
import { OpsDeskScreen } from './screens/OpsDeskScreen';
import { PlanningScreen } from './screens/PlanningScreen';
import { ReassessmentAltScreen } from './screens/ReassessmentAltScreen';
import { ReassessmentFinalScreen } from './screens/ReassessmentFinalScreen';
import { RelationshipsScreen } from './screens/RelationshipsScreen';
import { RiskScoringScreen } from './screens/RiskScoringScreen';
import { ScamNetworkScreen } from './screens/ScamNetworkScreen';
import { SecurityAuditScreen } from './screens/SecurityAuditScreen';
import { TxnAnalysisScreen } from './screens/TxnAnalysisScreen';
import { UrlAnalysisScreen } from './screens/UrlAnalysisScreen';
import { InvestigationProvider, useInvestigation } from './state/InvestigationContext';

function ScreenRouter() {
  const { state } = useInvestigation();

  switch (state.currentScreen) {
    case 'ops_desk':
      return <OpsDeskScreen />;
    case 'intel_queue':
      return <IntelQueueScreen />;
    case 'indicator_register':
      return <IndicatorRegisterScreen />;
    case 'risk_scoring':
      return <RiskScoringScreen />;
    case 'concept_overview':
      return <ConceptOverviewScreen />;
    case 'scam_network':
      return <ScamNetworkScreen />;
    case 'duplicate_detection':
      return <DuplicateDetectionScreen />;
    case 'correlation_review':
      return <CorrelationReviewScreen />;
    case 'intake':
      return <IntakeScreen />;
    case 'extraction':
      return <ExtractionScreen />;
    case 'assessment':
      return <AssessmentScreen />;
    case 'planning':
      return <PlanningScreen />;
    case 'url_analysis':
      return <UrlAnalysisScreen />;
    case 'reassessment_alt':
      return <ReassessmentAltScreen />;
    case 'txn_analysis':
      return <TxnAnalysisScreen />;
    case 'reassessment_final':
      return <ReassessmentFinalScreen />;
    case 'evidence_register':
      return <EvidenceRegisterScreen />;
    case 'relationships':
      return <RelationshipsScreen />;
    case 'dossier':
      return <DossierScreen />;
    case 'officer_review':
      return <OfficerReviewScreen />;
    case 'security_audit':
      return <SecurityAuditScreen />;
  }
}

function AppGate() {
  const { state } = useInvestigation();

  if (state.authStage !== 'authenticated') {
    return <OfficerAccessPortal />;
  }

  return (
    <>
      <AppShell>
        <ScreenRouter />
      </AppShell>
      <EvidenceModal />
      <OperationDrawer />
    </>
  );
}

export function App() {
  return (
    <InvestigationProvider>
      <AppGate />
    </InvestigationProvider>
  );
}

export default App;
