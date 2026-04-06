/**
 * api.js - API service for communicating with the Spring Boot backend.
 * @author - developer
 * @version - 1.0
 *
 * Base URL: /api/v1/quantities
 * All POST endpoints accept QuantityInputDTO { thisQuantityDTO, thatQuantityDTO, targetQuantityDTO? }
 * Each QuantityDTO = { value, unit, measurementType }
 */

const API_BASE = '/api/v1/quantities';

/**
 * Available units grouped by measurement type.
 * Matches the Spring Boot backend's QuantityDTO validation sets.
 */
export const UNIT_CONFIG = {
  Length: {
    measurementType: 'LengthUnit',
    units: [
      { label: 'Feet',        symbol: 'FEET' },
      { label: 'Inches',      symbol: 'INCHES' },
      { label: 'Yards',       symbol: 'YARDS' },
      { label: 'Centimeters', symbol: 'CENTIMETERS' },
      { label: 'Meters',      symbol: 'METERS' },
      { label: 'Kilometers',  symbol: 'KILOMETERS' },
      { label: 'Miles',       symbol: 'MILES' },
    ],
  },
  Weight: {
    measurementType: 'WeightUnit',
    units: [
      { label: 'Gram',      symbol: 'GRAM' },
      { label: 'Kilogram',  symbol: 'KILOGRAM' },
      { label: 'Milligram', symbol: 'MILLIGRAM' },
      { label: 'Pound',     symbol: 'POUND' },
      { label: 'Tonne',     symbol: 'TONNE' },
    ],
  },
  Temperature: {
    measurementType: 'TemperatureUnit',
    units: [
      { label: 'Celsius',    symbol: 'CELSIUS' },
      { label: 'Fahrenheit', symbol: 'FAHRENHEIT' },
      { label: 'Kelvin',     symbol: 'KELVIN' },
    ],
  },
  Volume: {
    measurementType: 'VolumeUnit',
    units: [
      { label: 'Litre',            symbol: 'LITRE' },
      { label: 'Milliliter',       symbol: 'MILLILITER' },
      { label: 'Gallon',           symbol: 'GALLON' },
      { label: 'Cubic Meter',      symbol: 'CUBIC_METER' },
      { label: 'Cubic Centimeter', symbol: 'CUBIC_CENTIMETER' },
    ],
  },
};

/**
 * Build a QuantityDTO object for the backend
 */
function buildQuantity(value, unit, measurementType) {
  return { value: parseFloat(value), unit, measurementType };
}

/**
 * Build a QuantityInputDTO object for the backend
 */
function buildInput(thisQ, thatQ, targetQ = null) {
  const body = { thisQuantityDTO: thisQ, thatQuantityDTO: thatQ };
  if (targetQ) body.targetQuantityDTO = targetQ;
  return body;
}

/**
 * Generic POST helper
 */
async function postRequest(endpoint, body) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.errorMessage || errData.message || `Request failed with status ${res.status}`);
  }
  return res.json();
}

/**
 * Convert a quantity from one unit to another
 */
export async function convertQuantity(value, fromUnit, toUnit, measurementType) {
  const thisQ = buildQuantity(value, fromUnit, measurementType);
  const thatQ = buildQuantity(0, toUnit, measurementType);
  return postRequest('/convert', buildInput(thisQ, thatQ));
}

/**
 * Compare two quantities
 */
export async function compareQuantity(val1, unit1, val2, unit2, measurementType) {
  const thisQ = buildQuantity(val1, unit1, measurementType);
  const thatQ = buildQuantity(val2, unit2, measurementType);
  return postRequest('/compare', buildInput(thisQ, thatQ));
}

/**
 * Add two quantities
 */
export async function addQuantity(val1, unit1, val2, unit2, measurementType) {
  const thisQ = buildQuantity(val1, unit1, measurementType);
  const thatQ = buildQuantity(val2, unit2, measurementType);
  return postRequest('/add', buildInput(thisQ, thatQ));
}

/**
 * Subtract two quantities
 */
export async function subtractQuantity(val1, unit1, val2, unit2, measurementType) {
  const thisQ = buildQuantity(val1, unit1, measurementType);
  const thatQ = buildQuantity(val2, unit2, measurementType);
  return postRequest('/subtract', buildInput(thisQ, thatQ));
}

/**
 * Divide two quantities
 */
export async function divideQuantity(val1, unit1, val2, unit2, measurementType) {
  const thisQ = buildQuantity(val1, unit1, measurementType);
  const thatQ = buildQuantity(val2, unit2, measurementType);
  return postRequest('/divide', buildInput(thisQ, thatQ));
}

/**
 * Get operation history by operation type
 */
export async function getOperationHistory(operation) {
  const res = await fetch(`${API_BASE}/history/operation/${operation}`);
  if (!res.ok) throw new Error('Failed to load history');
  return res.json();
}

/**
 * Get operation history by measurement type
 */
export async function getHistoryByType(type) {
  const res = await fetch(`${API_BASE}/history/type/${type}`);
  if (!res.ok) throw new Error('Failed to load history');
  return res.json();
}

/**
 * Get count of successful operations
 */
export async function getOperationCount(operation) {
  const res = await fetch(`${API_BASE}/count/${operation}`);
  if (!res.ok) throw new Error('Failed to load count');
  return res.json();
}

/**
 * Get errored operations history
 */
export async function getErroredHistory() {
  const res = await fetch(`${API_BASE}/history/errored`);
  if (!res.ok) throw new Error('Failed to load error history');
  return res.json();
}
