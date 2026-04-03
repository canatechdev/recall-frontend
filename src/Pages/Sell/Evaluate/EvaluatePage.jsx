import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import {
  getQuestionsByModelSlug,
  createSellListing,
} from "../../../api/services";
import "./EvaluatePage.css";

const EvaluatePage = () => {
  const { category, brand, model, variant } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const modelName = location.state?.modelName;
  const basePrice = location.state?.basePrice || 0;
  const image = location.state?.image;

  const BASE_URL = import.meta.env.VITE_API_URL;

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [finalPrice, setFinalPrice] = useState(basePrice);

  useEffect(() => {
    fetchQuestions();
  }, [model]);

  const fetchQuestions = async () => {
    try {
      const res = await getQuestionsByModelSlug(model);
      const data = res?.data?.[0]?.questions || [];
      setQuestions(data);
    } catch (err) {
      console.error("Error fetching questions:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (qId, option) => {
    setAnswers((prev) => {
      const updated = {
        ...prev,
        [qId]: {
          value: option.text,
          deduction: option.deduction,
          option_id: option.id,
        },
      };

      let totalDeductionPercent = 0;
      Object.values(updated).forEach((ans) => {
        totalDeductionPercent += ans.deduction || 0;
      });

      const calculatedPrice =
        basePrice - (basePrice * totalDeductionPercent) / 100;

      setFinalPrice(Math.max(calculatedPrice, 0));
      return updated;
    });
  };

  const isAllAnswered =
    questions.length > 0 &&
    Object.keys(answers).length === questions.length;

  const handleSubmit = async () => {
    try {
      setSubmitting(true);

      const formattedAnswers = Object.entries(answers).map(
        ([question_id, ans]) => ({
          question_id: Number(question_id),
          options: [ans.option_id],
        })
      );

      const payload = {
        category_slug: category,
        brand_slug: brand,
        model_slug: model,
        config_id: Number(variant),
        answers: formattedAnswers,
        expected_price: Math.round(finalPrice),
      };

      const res = await createSellListing(payload);
      const apiData = res.data;

      navigate(
        `/sell/${category}/${brand}/${model}/${variant}/checkout`,
        {
          state: {
            modelName,
            image,
            finalPrice,
            listing_id: apiData.id,
          },
        }
      );
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!questions.length) return <p>No questions found</p>;

  return (
    <div className="eval-container">

      {/* LEFT */}
      <div className="eval-left">

        <div className="eval-header">
          <div className="model-info">
            <img
              src={
                image
                  ? `${BASE_URL}/uploads/${image}`
                  : "/no-image.png"
              }
              alt={modelName || model}
            />
            <div>
              <p className="tag">Evaluating</p>
              <h2>{modelName || model}</h2>
            </div>
          </div>
        </div>

        {/* QUESTIONS */}
        {questions.map((q, index) => (
          <div key={q.id} className="question-card">

            <h3 data-step={index + 1}>
              {q.question}
            </h3>

            <p>Choose the closest option.</p>

            <div className="options-grid">
              {q.options.map((opt) => {
                const isActive =
                  answers[q.id]?.value === opt.text;

                return (
                  <button
                    key={opt.id}
                    className={isActive ? "active" : ""}
                    onClick={() => handleAnswer(q.id, opt)}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>

          </div>
        ))}

      </div>

      {/* RIGHT (WILL MOVE BOTTOM ON MOBILE) */}
      <div className="eval-right">
        <h3>Device Evaluation</h3>

        <div className="price-box">
          <p>Estimated Value</p>
          <h2>
            {isAllAnswered
              ? "Proceed to checkout to see final price"
              : "₹ XX,XXX"}
          </h2>
        </div>

        <div className="summary">
          {questions.map((q) => (
            <div key={q.id} className="summary-item">
              <p className="q">{q.question}</p>
              <p className="a">
                {answers[q.id]?.value || "Not answered"}
              </p>
            </div>
          ))}
        </div>

        <button
          className="quote-btn"
          disabled={!isAllAnswered || submitting}
          onClick={handleSubmit}
        >
          {submitting ? "Processing..." : "Proceed to Checkout"}
        </button>
      </div>

    </div>
  );
};

export default EvaluatePage;