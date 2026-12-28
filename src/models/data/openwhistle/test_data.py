"""Offline checks for the OpenWhistle feature code (no network needed).

Run:  python -m unittest src.models.data.openwhistle.test_data -v
"""

import unittest

import numpy as np

from .data import FEATURE_NAMES, contour_features


class ContourFeatureTests(unittest.TestCase):
    def test_vector_length_matches_names(self):
        f = contour_features([1000.0, 1100.0, 1200.0], 0.5)
        self.assertEqual(len(f), len(FEATURE_NAMES))

    def test_nan_and_zero_frames_are_dropped(self):
        f = contour_features([np.nan, 0.0, 1000.0, 1000.0], 1.0)
        voiced_fraction = f[FEATURE_NAMES.index("voiced_fraction")]
        self.assertAlmostEqual(voiced_fraction, 0.5)

    def test_flat_contour_has_zero_range_and_slope(self):
        f = contour_features([800.0] * 10, 1.0)
        self.assertAlmostEqual(f[FEATURE_NAMES.index("range_octaves")], 0.0)
        self.assertAlmostEqual(f[FEATURE_NAMES.index("slope_octaves_per_s")], 0.0)

    def test_rising_contour_has_positive_slope_per_second(self):
        f = contour_features([1000.0, 2000.0], 0.5)  # one octave over 0.5 s
        self.assertAlmostEqual(f[FEATURE_NAMES.index("slope_octaves_per_s")], 2.0)

    def test_empty_contour_is_finite_and_flagged(self):
        f = contour_features([np.nan, np.nan], 0.2)
        self.assertTrue(np.isfinite(f).all())
        self.assertEqual(f[FEATURE_NAMES.index("voiced_fraction")], 0.0)


if __name__ == "__main__":
    unittest.main()
