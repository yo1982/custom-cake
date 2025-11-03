
import React from 'react';
import type { CakeConfiguration, SizeOption, FlavorOption, FillingOption, ToppingOption } from '../types';
import { SIZES, FLAVORS, FILLINGS, TOPPINGS, MAX_FILLINGS, PRESET_COLORS } from '../constants';
import { Step } from './Step';
import { OptionSelector } from './OptionSelector';
import { ToppingSelector } from './ToppingSelector';

interface CustomizationPanelProps {
  config: CakeConfiguration;
  onUpdate: <K extends keyof CakeConfiguration>(key: K, value: CakeConfiguration[K]) => void;
  onFillingChange: (filling: FillingOption) => void;
  onImageUpload: (file: File | null) => void;
  activeStep: string;
  setActiveStep: (stepId: string) => void;
}

export const CustomizationPanel: React.FC<CustomizationPanelProps> = ({ config, onUpdate, onFillingChange, onImageUpload, activeStep, setActiveStep }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 space-y-4">
      <Step title="1. Choose Your Size" stepId="size" activeStep={activeStep} setActiveStep={setActiveStep}>
        <OptionSelector<SizeOption>
          options={SIZES}
          selected={config.size}
          onSelect={(option) => onUpdate('size', option)}
        />
      </Step>

      <Step title="2. Select Flavor & Fillings" stepId="flavor" activeStep={activeStep} setActiveStep={setActiveStep}>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">Base Flavor</h3>
        <OptionSelector<FlavorOption>
          options={FLAVORS}
          selected={config.flavor}
          onSelect={(option) => onUpdate('flavor', option)}
        />
        <h3 className="text-lg font-semibold text-gray-700 mt-6 mb-2">Extra Fillings (up to {MAX_FILLINGS})</h3>
        <OptionSelector<FillingOption>
          options={FILLINGS}
          selected={config.fillings}
          onSelect={onFillingChange}
          multiSelect
        />
      </Step>

      <Step title="3. Pick a Color" stepId="color" activeStep={activeStep} setActiveStep={setActiveStep}>
        <div className="flex items-center gap-4 flex-wrap">
          {PRESET_COLORS.map(c => (
            <button
              key={c}
              onClick={() => onUpdate('color', c)}
              className={`w-12 h-12 rounded-full cursor-pointer transition-transform transform hover:scale-110 border-2 ${config.color === c ? 'border-pink-500 ring-2 ring-pink-500' : 'border-gray-200'}`}
              style={{ backgroundColor: c }}
              aria-label={`Color ${c}`}
            />
          ))}
          <div className="relative w-12 h-12">
            <input
              type="color"
              value={config.color}
              onChange={(e) => onUpdate('color', e.target.value)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="w-12 h-12 rounded-full border-2 border-gray-300 bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500 flex items-center justify-center" style={{ backgroundColor: config.color }}>
              <span className="text-white text-xs mix-blend-difference">Pick</span>
            </div>
          </div>
        </div>
      </Step>

      <Step title="4. Add a Topping" stepId="topping" activeStep={activeStep} setActiveStep={setActiveStep}>
        <ToppingSelector
          options={TOPPINGS}
          selected={config.topping}
          onSelect={(option) => onUpdate('topping', option)}
        />
      </Step>

      <Step title="5. Write & Print" stepId="write" activeStep={activeStep} setActiveStep={setActiveStep}>
         <div className="space-y-4">
            <div>
              <label htmlFor="cake-text" className="block text-lg font-semibold text-gray-700 mb-2">Write on Cake</label>
              <input
                id="cake-text"
                type="text"
                value={config.text}
                onChange={(e) => onUpdate('text', e.target.value)}
                placeholder="e.g., Happy Birthday!"
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-400 focus:border-transparent transition"
              />
            </div>
            <div>
              <label htmlFor="cake-image" className="block text-lg font-semibold text-gray-700 mb-2">Print an Image</label>
              <input
                id="cake-image"
                type="file"
                accept="image/png, image/jpeg"
                onChange={(e) => onImageUpload(e.target.files ? e.target.files[0] : null)}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-100 file:text-pink-700 hover:file:bg-pink-200 transition"
              />
               {config.imagePreviewUrl && <img src={config.imagePreviewUrl} alt="Preview" className="mt-4 w-24 h-24 rounded-lg object-cover" />}
            </div>
         </div>
      </Step>
    </div>
  );
};
