import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Paper,
  IconButton,
  Snackbar,
} from "@mui/material";
import SwapVertIcon from "@mui/icons-material/SwapVert";
import axios from "axios";
import TokenIcon from "./TokenIcon";

interface Token {
  currency: string;
  price: number;
  icon?: string;
}

const SwapForm: React.FC = () => {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [fromToken, setFromToken] = useState<string>("");
  const [toToken, setToToken] = useState<string>("");
  const [fromAmount, setFromAmount] = useState<string>("");
  const [toAmount, setToAmount] = useState<string>("");
  const [fromAmountError, setFromAmountError] = useState<string>("");
  const [toAmountError, setToAmountError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showSnackbar, setShowSnackbar] = useState<boolean>(false);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await axios.get(
          "https://interview.switcheo.com/prices.json"
        );
        const prices = response.data;
        const tokenData = prices.map((price: any) => ({
          ...price,
          icon: `https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/${price.currency}.svg`,
        }));

        setTokens(tokenData);
        if (tokenData.length > 0) {
          setFromToken(tokenData[0].currency);
          if (tokenData.length > 1) {
            setToToken(tokenData[1].currency);
          }
        }
      } catch (error) {
        console.error("Error fetching token prices:", error);
      }
    };

    fetchPrices();
  }, []);

  const validateAmount = (amount: string) => {
    if (isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      return "Amount must be a positive number";
    }
    return "";
  };

  const handleAmountChange = (amount: string, direction: "from" | "to") => {
    if (direction === "from") {
      setFromAmount(amount);
      setFromAmountError(validateAmount(amount));
      if (fromToken && toToken) {
        const fromPrice = tokens.find((t) => t.currency === fromToken)?.price;
        const toPrice = tokens.find((t) => t.currency === toToken)?.price;
        if (fromPrice && toPrice) {
          const result = (parseFloat(amount) * fromPrice) / toPrice;
          setToAmount(result.toFixed(6));
          setToAmountError("");
        }
      }
    } else {
      setToAmount(amount);
      setToAmountError(validateAmount(amount));
      if (fromToken && toToken) {
        const fromPrice = tokens.find((t) => t.currency === fromToken)?.price;
        const toPrice = tokens.find((t) => t.currency === toToken)?.price;
        if (fromPrice && toPrice) {
          const result = (parseFloat(amount) * toPrice) / fromPrice;
          setFromAmount(result.toFixed(6));
          setFromAmountError("");
        }
      }
    }
  };

  const handleSwap = () => {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSnackbar(true);
      setFromAmount("");
      setToAmount("");
    }, 2000);
  };

  return (
    <Paper sx={{ padding: 4, borderRadius: 2, maxWidth: 400, margin: "auto" }}>
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        open={showSnackbar}
        onClose={() => setShowSnackbar(false)}
        message={`Successfully swapped ${fromAmount} ${fromToken} for ${toAmount} ${toToken}`}
        key={`topright`}
      />
      <Typography variant="h5" sx={{ marginBottom: 2 }}>
        Swap
      </Typography>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <FormControl fullWidth>
          <InputLabel>From</InputLabel>
          <Select
            sx={{
              "& .MuiSelect-select": {
                display: "flex",
                alignItems: "center",
              },
            }}
            value={fromToken}
            onChange={(e) => setFromToken(e.target.value)}
            label="From"
          >
            {tokens.map((token) => (
              <MenuItem key={token.currency} value={token.currency}>
                <TokenIcon src={token.icon} alt={token.currency} />
                {token.currency}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label="Amount to send"
          type="number"
          value={fromAmount}
          onChange={(e) => handleAmountChange(e.target.value, "from")}
          fullWidth
          error={!!fromAmountError}
          helperText={fromAmountError}
        />
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <IconButton onClick={handleSwap}>
            <SwapVertIcon />
          </IconButton>
        </Box>
        <FormControl fullWidth>
          <InputLabel>To</InputLabel>
          <Select
            sx={{
              "& .MuiSelect-select": {
                display: "flex",
                alignItems: "center",
              },
            }}
            value={toToken}
            onChange={(e) => setToToken(e.target.value)}
            label="To"
          >
            {tokens.map((token) => (
              <MenuItem key={token.currency} value={token.currency}>
                <TokenIcon src={token.icon} alt={token.currency} />
                {token.currency}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <TextField
          label="Amount to receive"
          type="number"
          value={toAmount}
          onChange={(e) => handleAmountChange(e.target.value, "to")}
          fullWidth
          error={!!toAmountError}
          helperText={toAmountError}
        />
        <Button
          onClick={handleSubmit}
          variant="contained"
          fullWidth
          disabled={
            isSubmitting ||
            !!fromAmountError ||
            !!toAmountError ||
            !fromAmount ||
            !toAmount
          }
        >
          {isSubmitting ? "SWAPPING..." : "CONFIRM SWAP"}
        </Button>
      </Box>
    </Paper>
  );
};

export default SwapForm;
