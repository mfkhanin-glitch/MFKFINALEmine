"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  FunnelFabric, FunnelSilhouette, PrimaryGarmentCategoryItem,
  PRIMARY_GARMENT_CHOICES, FUNNEL_SILHOUETTES, FUNNEL_FABRICS
} from '@/lib/custom-tailoring-funnel-data';

export interface CustomDetails {
  lapel?: string;
  buttonConfig?: string;
  waistcoat?: string;
  pocket?: string;
  vent?: string;
  trouser?: string;
  trouserWaist?: string;
  collar?: string;
  frontClosure?: string;
  buttonStyle?: string;
  length?: string;
  slit?: string;
  embellishment?: string;
  buttonDetail?: string;
  monogram?: string;
  jodhpuriStyle?: string;
}

export interface OnlineMeasurements {
  garmentCategory?: 'suit' | 'sherwani';
  unit?: 'cm' | 'in';
  standardSize: string;
  height?: string;
  chest?: string;
  waist?: string;
  shoulder?: string;
  sleeve?: string;
  trouserLength?: string;
  sampleGarmentCourier: boolean;

  // Suit Jacket (CM / Inches)
  jacketLength?: string;
  jacketShoulder?: string;
  jacketChest?: string;
  jacketSleeves?: string;
  jacketStomach?: string;
  jacketHip?: string;
  jacketWaist?: string;

  // Suit Pants (CM / Inches)
  pantsWaist?: string;
  pantsHips?: string;
  pantsKnee?: string;
  pantsThigh?: string;
  pantsBottom?: string;
  pantsRise?: string;
  pantsLength?: string;

  // Sherwani / Indo-Western (Inches / CM)
  neck?: string;
  wrist?: string;
  stomach?: string;
  hips?: string;
  sherwaniLength?: string;
  trouserInseam?: string;
  fittingNotes?: string;

  // Additional point values
  detailedMeasurements?: Record<string, string>;
}

export interface ConsultationForm {
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes: string;
}

interface TailoringFunnelContextType {
  // Selections
  selectedPrimaryChoice: PrimaryGarmentCategoryItem | null;
  setSelectedPrimaryChoice: (choice: PrimaryGarmentCategoryItem | null) => void;
  selectedSilhouette: FunnelSilhouette | null;
  setSelectedSilhouette: (silhouette: FunnelSilhouette | null) => void;
  selectedFabric: FunnelFabric | null;
  setSelectedFabric: (fabric: FunnelFabric | null) => void;
  suitingOccasionFilter: 'all' | 'formal' | 'party';
  setSuitingOccasionFilter: (filter: 'all' | 'formal' | 'party') => void;
  customDetails: CustomDetails;
  setCustomDetails: React.Dispatch<React.SetStateAction<CustomDetails>>;
  
  // Measurements & Appointment
  measurementMode: 'offline' | 'online';
  setMeasurementMode: (mode: 'offline' | 'online') => void;
  onlineMeasurements: OnlineMeasurements;
  setOnlineMeasurements: React.Dispatch<React.SetStateAction<OnlineMeasurements>>;
  consultationForm: ConsultationForm;
  setConsultationForm: React.Dispatch<React.SetStateAction<ConsultationForm>>;
  
  // Reference & State
  designRefCode: string;
  setDesignRefCode: (code: string) => void;
  isLoaded: boolean;
  resetFunnel: () => void;
}

const STORAGE_KEY = 'mfk_tailoring_funnel_session';

const defaultOnlineMeasurements: OnlineMeasurements = {
  garmentCategory: 'suit',
  unit: 'cm',
  standardSize: '40 (L)',
  height: '',
  chest: '',
  waist: '',
  shoulder: '',
  sleeve: '',
  trouserLength: '',
  sampleGarmentCourier: false,
  jacketLength: '',
  jacketShoulder: '',
  jacketChest: '',
  jacketSleeves: '',
  jacketStomach: '',
  jacketHip: '',
  jacketWaist: '',
  pantsWaist: '',
  pantsHips: '',
  pantsKnee: '',
  pantsThigh: '',
  pantsBottom: '',
  pantsRise: '',
  pantsLength: '',
  neck: '',
  wrist: '',
  stomach: '',
  hips: '',
  sherwaniLength: '',
  trouserInseam: '',
  fittingNotes: '',
  detailedMeasurements: {},
};

const defaultConsultationForm: ConsultationForm = {
  fullName: '',
  phone: '',
  whatsapp: '',
  email: '',
  preferredDate: '',
  preferredTime: 'Morning (11:00 AM - 2:00 PM)',
  additionalNotes: '',
};

const TailoringFunnelContext = createContext<TailoringFunnelContextType | undefined>(undefined);

export function TailoringFunnelProvider({ children }: { children: ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedPrimaryChoice, setSelectedPrimaryChoice] = useState<PrimaryGarmentCategoryItem | null>(null);
  const [selectedSilhouette, setSelectedSilhouette] = useState<FunnelSilhouette | null>(null);
  const [selectedFabric, setSelectedFabric] = useState<FunnelFabric | null>(null);
  const [suitingOccasionFilter, setSuitingOccasionFilter] = useState<'all' | 'formal' | 'party'>('all');
  const [customDetails, setCustomDetails] = useState<CustomDetails>({});
  const [measurementMode, setMeasurementMode] = useState<'offline' | 'online'>('online');
  const [onlineMeasurements, setOnlineMeasurements] = useState<OnlineMeasurements>(defaultOnlineMeasurements);
  const [consultationForm, setConsultationForm] = useState<ConsultationForm>(defaultConsultationForm);
  const [designRefCode, setDesignRefCode] = useState<string>('');

  // 1. Hydrate from localStorage on client mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.selectedPrimaryChoiceId) {
          const foundChoice = PRIMARY_GARMENT_CHOICES.find(c => c.id === parsed.selectedPrimaryChoiceId);
          if (foundChoice) setSelectedPrimaryChoice(foundChoice);
        }
        if (parsed.selectedSilhouetteId) {
          const foundSil = FUNNEL_SILHOUETTES.find(s => s.id === parsed.selectedSilhouetteId);
          if (foundSil) setSelectedSilhouette(foundSil);
        }
        if (parsed.selectedFabricId) {
          const foundFab = FUNNEL_FABRICS.find(f => f.id === parsed.selectedFabricId);
          if (foundFab) setSelectedFabric(foundFab);
        }
        if (parsed.suitingOccasionFilter) setSuitingOccasionFilter(parsed.suitingOccasionFilter);
        if (parsed.customDetails) setCustomDetails(parsed.customDetails);
        if (parsed.measurementMode) setMeasurementMode(parsed.measurementMode);
        if (parsed.onlineMeasurements) {
          setOnlineMeasurements(prev => ({ ...defaultOnlineMeasurements, ...parsed.onlineMeasurements }));
        }
        if (parsed.consultationForm) setConsultationForm(parsed.consultationForm);
        if (parsed.designRefCode) setDesignRefCode(parsed.designRefCode);
      }
    } catch (e) {
      console.warn("Could not parse saved tailoring session:", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // 2. Generate a reference code if not present
  useEffect(() => {
    if (!designRefCode) {
      const randomId = Math.floor(1000 + Math.random() * 9000);
      setDesignRefCode(`MFK-TL-${randomId}`);
    }
  }, [designRefCode]);

  // 3. Persist to localStorage on changes
  useEffect(() => {
    if (!isLoaded) return;
    try {
      const payload = {
        selectedPrimaryChoiceId: selectedPrimaryChoice?.id,
        selectedSilhouetteId: selectedSilhouette?.id,
        selectedFabricId: selectedFabric?.id,
        suitingOccasionFilter,
        customDetails,
        measurementMode,
        onlineMeasurements,
        consultationForm,
        designRefCode,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn("Could not persist tailoring session:", e);
    }
  }, [
    isLoaded,
    selectedPrimaryChoice,
    selectedSilhouette,
    selectedFabric,
    suitingOccasionFilter,
    customDetails,
    measurementMode,
    onlineMeasurements,
    consultationForm,
    designRefCode
  ]);

  const resetFunnel = () => {
    setSelectedPrimaryChoice(null);
    setSelectedSilhouette(null);
    setSelectedFabric(null);
    setCustomDetails({});
    setMeasurementMode('offline');
    setOnlineMeasurements(defaultOnlineMeasurements);
    setConsultationForm(defaultConsultationForm);
    const newRef = `MFK-TL-${Math.floor(1000 + Math.random() * 9000)}`;
    setDesignRefCode(newRef);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {}
  };

  return (
    <TailoringFunnelContext.Provider
      value={{
        selectedPrimaryChoice,
        setSelectedPrimaryChoice,
        selectedSilhouette,
        setSelectedSilhouette,
        selectedFabric,
        setSelectedFabric,
        suitingOccasionFilter,
        setSuitingOccasionFilter,
        customDetails,
        setCustomDetails,
        measurementMode,
        setMeasurementMode,
        onlineMeasurements,
        setOnlineMeasurements,
        consultationForm,
        setConsultationForm,
        designRefCode,
        setDesignRefCode,
        isLoaded,
        resetFunnel,
      }}
    >
      {children}
    </TailoringFunnelContext.Provider>
  );
}

export function useTailoringFunnel() {
  const context = useContext(TailoringFunnelContext);
  if (!context) {
    throw new Error('useTailoringFunnel must be used within a TailoringFunnelProvider');
  }
  return context;
}
