"use client";

import { useEffect, useState, FormEvent } from "react";

const API_URL = "/api/user";

const INDIA_STATES = [
  { code: "HR", name: "Haryana" },
  { code: "MH", name: "Maharashtra" },
  { code: "GA", name: "Goa" },
  { code: "MN", name: "Manipur" },
  { code: "PY", name: "Puducherry" },
  { code: "TG", name: "Telangana" },
  { code: "OR", name: "Odisha" },
  { code: "RJ", name: "Rajasthan" },
  { code: "PB", name: "Punjab" },
  { code: "UK", name: "Uttarakhand" },
  { code: "AP", name: "Andhra Pradesh" },
  { code: "NL", name: "Nagaland" },
  { code: "LD", name: "Lakshadweep" },
  { code: "HP", name: "Himachal Pradesh" },
  { code: "DL", name: "Delhi" },
  { code: "UP", name: "Uttar Pradesh" },
  { code: "AN", name: "Andaman and Nicobar Islands" },
  { code: "AR", name: "Arunachal Pradesh" },
  { code: "JH", name: "Jharkhand" },
  { code: "KA", name: "Karnataka" },
  { code: "AS", name: "Assam" },
  { code: "KL", name: "Kerala" },
  { code: "JK", name: "Jammu and Kashmir" },
  { code: "GJ", name: "Gujarat" },
  { code: "CH", name: "Chandigarh" },
  {
    code: "DH",
    name: "Dadra and Nagar Haveli and Daman and Diu",
  },
  { code: "SK", name: "Sikkim" },
  { code: "TN", name: "Tamil Nadu" },
  { code: "MZ", name: "Mizoram" },
  { code: "BR", name: "Bihar" },
  { code: "TR", name: "Tripura" },
  { code: "MP", name: "Madhya Pradesh" },
  { code: "CT", name: "Chhattisgarh" },
  { code: "LA", name: "Ladakh" },
  { code: "WB", name: "West Bengal" },
];

export type FieldErrors = {
  phoneNo?: string;
  state?: string;
  city?: string;
};

export type City = {
  name: string;
  state_code: string;
};

function getStateCode(initialState?: string) {
  if (!initialState) return "";
  const matchByCode = INDIA_STATES.find(
    (s) => s.code.toLowerCase() === initialState.toLowerCase()
  );
  if (matchByCode) return matchByCode.code;
  const matchByName = INDIA_STATES.find(
    (s) => s.name.toLowerCase() === initialState.toLowerCase()
  );
  return matchByName?.code ?? "";
}

export interface UseUpdateUserDialogOptions {
  id?: string;
  email?: string;
  initialFirstName?: string;
  initialLastName?: string;
  initialEmail?: string;
  initialPhoneNo?: string;
  initialState?: string;
  initialCity?: string;
  onUpdated?: (user: any) => void;
}

export function useUpdateUserDialog({
  id,
  email,
  initialFirstName = "",
  initialLastName = "",
  initialEmail = email ?? "",
  initialPhoneNo = "",
  initialState = "",
  initialCity = "",
  onUpdated,
}: UseUpdateUserDialogOptions) {
  const [firstName] = useState(initialFirstName);
  const [lastName] = useState(initialLastName);
  const [emailVal] = useState(initialEmail);
  const [phoneNo, setPhoneNo] = useState(initialPhoneNo);
  const [stateCode, setStateCode] = useState(getStateCode(initialState));
  const [city, setCity] = useState(initialCity);

  const [citiesData, setCitiesData] = useState<City[]>([]);
  const [citiesLoading, setCitiesLoading] = useState(false);

  const [apiError, setApiError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ------------ side effects ------------
  useEffect(() => {
    const fetchCities = async () => {
      try {
        setCitiesLoading(true);
        const res = await fetch(
          "https://raw.githubusercontent.com/MrZorawaR/IndianCities/refs/heads/main/cities.json"
        );
        const data = (await res.json()) as City[];
        setCitiesData(data);
      } catch (e) {
        console.error("Failed to load cities", e);
      } finally {
        setCitiesLoading(false);
      }
    };

    fetchCities();
  }, []);

  const filteredCities = stateCode
    ? citiesData.filter((c) => c.state_code === stateCode)
    : [];

  // ------------ handlers ------------
  const handlePhoneChange = (value: string) => {
    setPhoneNo(value);
    setFieldErrors((prev) => ({ ...prev, phoneNo: undefined }));
  };

  const handleStateChange = (value: string) => {
    setStateCode(value);
    setCity("");
    setFieldErrors((prev) => ({ ...prev, state: undefined }));
  };

  const handleCityChange = (value: string) => {
    setCity(value);
    setFieldErrors((prev) => ({ ...prev, city: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setApiError(null);

    const errors: FieldErrors = {};
    if (!phoneNo.trim()) errors.phoneNo = "Phone number is required.";
    if (!stateCode) errors.state = "State is required.";
    if (!city.trim()) errors.city = "City is required.";

    if (!id && !emailVal) {
      setApiError("ID or Email is required to update a user.");
    }

    if (Object.keys(errors).length > 0 || (!id && !emailVal)) {
      setFieldErrors(errors);
      return;
    }

    try {
      setIsSubmitting(true);
      setFieldErrors({});

      const payload: Record<string, unknown> = {};

      if (id) payload.id = id;
      if (emailVal) payload.email = emailVal.trim();

      if (firstName.trim()) payload.firstName = firstName.trim();
      if (lastName.trim()) payload.lastName = lastName.trim();
      if (phoneNo.trim()) payload.phoneNo = phoneNo.trim();

      const stateName =
        INDIA_STATES.find((s) => s.code === stateCode)?.name || stateCode;
      payload.state = stateName;
      payload.city = city.trim();

      const res = await fetch(API_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setApiError(data?.error || "Failed to update user.");
        return;
      }

      onUpdated?.(data);
    } catch (err) {
      console.error(err);
      setApiError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    // values
    firstName,
    lastName,
    emailVal,
    phoneNo,
    stateCode,
    city,
    states: INDIA_STATES,
    cities: filteredCities,
    // meta
    apiError,
    fieldErrors,
    isSubmitting,
    citiesLoading,
    // handlers
    handleSubmit,
    handlePhoneChange,
    handleStateChange,
    handleCityChange,
  };
}
