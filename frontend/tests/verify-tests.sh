#!/bin/bash

# FitFinder Test Suite Verification Script
# Verifies all test files are present and correctly configured

echo "🧪 FitFinder Test Suite Verification"
echo "======================================"
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counters
TOTAL=0
PASSED=0
FAILED=0

check_file() {
    TOTAL=$((TOTAL + 1))
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $1"
        PASSED=$((PASSED + 1))
        return 0
    else
        echo -e "${RED}✗${NC} $1 (missing)"
        FAILED=$((FAILED + 1))
        return 1
    fi
}

check_dir() {
    TOTAL=$((TOTAL + 1))
    if [ -d "$1" ]; then
        echo -e "${GREEN}✓${NC} $1/"
        PASSED=$((PASSED + 1))
        return 0
    else
        echo -e "${RED}✗${NC} $1/ (missing)"
        FAILED=$((FAILED + 1))
        return 1
    fi
}

# Check directory structure
echo "📁 Directory Structure"
echo "----------------------"
check_dir "tests"
check_dir "tests/utils"
echo ""

# Check configuration files
echo "⚙️  Configuration Files"
echo "----------------------"
check_file "vitest.config.ts"
check_file "tests/setup.ts"
check_file "tsconfig.json"
echo ""

# Check test files
echo "🧪 Test Files"
echo "-------------"
check_file "tests/App.test.tsx"
check_file "tests/SearchBar.test.tsx"
check_file "tests/FilterPanel.test.tsx"
check_file "tests/FitnessCard.test.tsx"
check_file "tests/FitnessList.test.tsx"
check_file "tests/integration.test.tsx"
echo ""

# Check utility files
echo "🔧 Utility Files"
echo "----------------"
check_file "tests/utils/testUtils.tsx"
check_file "tests/utils/mockData.ts"
echo ""

# Check documentation
echo "📚 Documentation"
echo "----------------"
check_file "tests/README.md"
check_file "tests/TEST_SUMMARY.md"
echo ""

# Check package.json dependencies
echo "📦 Dependencies Check"
echo "--------------------"
if [ -f "package.json" ]; then
    if grep -q "vitest" package.json; then
        echo -e "${GREEN}✓${NC} vitest found in package.json"
        PASSED=$((PASSED + 1))
    else
        echo -e "${YELLOW}⚠${NC} vitest not found in package.json"
    fi
    TOTAL=$((TOTAL + 1))

    if grep -q "@testing-library/react" package.json; then
        echo -e "${GREEN}✓${NC} @testing-library/react found"
        PASSED=$((PASSED + 1))
    else
        echo -e "${YELLOW}⚠${NC} @testing-library/react not found"
    fi
    TOTAL=$((TOTAL + 1))

    if grep -q "@testing-library/user-event" package.json; then
        echo -e "${GREEN}✓${NC} @testing-library/user-event found"
        PASSED=$((PASSED + 1))
    else
        echo -e "${YELLOW}⚠${NC} @testing-library/user-event not found"
    fi
    TOTAL=$((TOTAL + 1))
else
    echo -e "${RED}✗${NC} package.json not found"
    FAILED=$((FAILED + 3))
    TOTAL=$((TOTAL + 3))
fi
echo ""

# Count test cases
echo "📊 Test Statistics"
echo "------------------"
TEST_COUNT=$(find tests -name "*.test.tsx" -exec grep -c "it(" {} + | awk '{s+=$1} END {print s}')
DESCRIBE_COUNT=$(find tests -name "*.test.tsx" -exec grep -c "describe(" {} + | awk '{s+=$1} END {print s}')
TEST_FILE_COUNT=$(find tests -name "*.test.tsx" | wc -l)

echo "Test Files: $TEST_FILE_COUNT"
echo "Test Suites: $DESCRIBE_COUNT"
echo "Test Cases: ~$TEST_COUNT"
echo ""

# File sizes
echo "📏 File Sizes"
echo "-------------"
du -sh tests 2>/dev/null || echo "Unable to calculate"
echo ""

# Summary
echo "📋 Summary"
echo "----------"
echo -e "Total Checks: $TOTAL"
echo -e "${GREEN}Passed: $PASSED${NC}"
if [ $FAILED -gt 0 ]; then
    echo -e "${RED}Failed: $FAILED${NC}"
fi
echo ""

# Final result
if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}✅ All checks passed! Test suite is ready.${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. npm install"
    echo "  2. npm test"
    echo "  3. npm run test:coverage"
    exit 0
else
    echo -e "${RED}❌ Some checks failed. Please review the issues above.${NC}"
    exit 1
fi
