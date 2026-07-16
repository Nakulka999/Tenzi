function Dice({ value, held, onClick }) {
    return (
      <div className={held ? "diceHeld" : "diceUnHeld"} onClick={onClick} >
        {value}
      </div>
    );
  }
  
  export default Dice;
  