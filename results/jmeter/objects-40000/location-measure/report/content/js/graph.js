/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 33.0, "minX": 0.0, "maxY": 1550.0, "series": [{"data": [[0.0, 33.0], [0.1, 66.0], [0.2, 76.0], [0.3, 81.0], [0.4, 87.0], [0.5, 92.0], [0.6, 99.0], [0.7, 105.0], [0.8, 115.0], [0.9, 126.0], [1.0, 140.0], [1.1, 148.0], [1.2, 154.0], [1.3, 165.0], [1.4, 174.0], [1.5, 178.0], [1.6, 182.0], [1.7, 184.0], [1.8, 185.0], [1.9, 187.0], [2.0, 188.0], [2.1, 190.0], [2.2, 191.0], [2.3, 192.0], [2.4, 193.0], [2.5, 194.0], [2.6, 194.0], [2.7, 195.0], [2.8, 196.0], [2.9, 196.0], [3.0, 197.0], [3.1, 198.0], [3.2, 198.0], [3.3, 199.0], [3.4, 200.0], [3.5, 200.0], [3.6, 201.0], [3.7, 202.0], [3.8, 202.0], [3.9, 203.0], [4.0, 204.0], [4.1, 205.0], [4.2, 205.0], [4.3, 206.0], [4.4, 207.0], [4.5, 207.0], [4.6, 208.0], [4.7, 209.0], [4.8, 210.0], [4.9, 211.0], [5.0, 211.0], [5.1, 212.0], [5.2, 213.0], [5.3, 214.0], [5.4, 214.0], [5.5, 215.0], [5.6, 216.0], [5.7, 216.0], [5.8, 217.0], [5.9, 217.0], [6.0, 218.0], [6.1, 218.0], [6.2, 219.0], [6.3, 219.0], [6.4, 220.0], [6.5, 220.0], [6.6, 220.0], [6.7, 221.0], [6.8, 221.0], [6.9, 222.0], [7.0, 222.0], [7.1, 222.0], [7.2, 223.0], [7.3, 223.0], [7.4, 223.0], [7.5, 224.0], [7.6, 224.0], [7.7, 224.0], [7.8, 225.0], [7.9, 225.0], [8.0, 225.0], [8.1, 225.0], [8.2, 226.0], [8.3, 226.0], [8.4, 227.0], [8.5, 227.0], [8.6, 227.0], [8.7, 228.0], [8.8, 228.0], [8.9, 228.0], [9.0, 229.0], [9.1, 229.0], [9.2, 229.0], [9.3, 230.0], [9.4, 230.0], [9.5, 230.0], [9.6, 230.0], [9.7, 231.0], [9.8, 231.0], [9.9, 231.0], [10.0, 232.0], [10.1, 232.0], [10.2, 232.0], [10.3, 232.0], [10.4, 232.0], [10.5, 233.0], [10.6, 233.0], [10.7, 233.0], [10.8, 233.0], [10.9, 234.0], [11.0, 234.0], [11.1, 234.0], [11.2, 235.0], [11.3, 235.0], [11.4, 235.0], [11.5, 236.0], [11.6, 236.0], [11.7, 236.0], [11.8, 237.0], [11.9, 237.0], [12.0, 237.0], [12.1, 237.0], [12.2, 238.0], [12.3, 238.0], [12.4, 238.0], [12.5, 239.0], [12.6, 239.0], [12.7, 239.0], [12.8, 239.0], [12.9, 240.0], [13.0, 240.0], [13.1, 240.0], [13.2, 240.0], [13.3, 241.0], [13.4, 241.0], [13.5, 241.0], [13.6, 242.0], [13.7, 242.0], [13.8, 242.0], [13.9, 243.0], [14.0, 243.0], [14.1, 243.0], [14.2, 244.0], [14.3, 244.0], [14.4, 244.0], [14.5, 244.0], [14.6, 245.0], [14.7, 245.0], [14.8, 245.0], [14.9, 246.0], [15.0, 246.0], [15.1, 247.0], [15.2, 247.0], [15.3, 247.0], [15.4, 248.0], [15.5, 248.0], [15.6, 248.0], [15.7, 248.0], [15.8, 249.0], [15.9, 249.0], [16.0, 249.0], [16.1, 250.0], [16.2, 250.0], [16.3, 250.0], [16.4, 251.0], [16.5, 251.0], [16.6, 251.0], [16.7, 252.0], [16.8, 252.0], [16.9, 252.0], [17.0, 252.0], [17.1, 253.0], [17.2, 253.0], [17.3, 253.0], [17.4, 253.0], [17.5, 254.0], [17.6, 254.0], [17.7, 254.0], [17.8, 254.0], [17.9, 255.0], [18.0, 255.0], [18.1, 255.0], [18.2, 255.0], [18.3, 256.0], [18.4, 256.0], [18.5, 256.0], [18.6, 256.0], [18.7, 257.0], [18.8, 257.0], [18.9, 257.0], [19.0, 257.0], [19.1, 258.0], [19.2, 258.0], [19.3, 258.0], [19.4, 258.0], [19.5, 259.0], [19.6, 259.0], [19.7, 259.0], [19.8, 259.0], [19.9, 260.0], [20.0, 260.0], [20.1, 260.0], [20.2, 261.0], [20.3, 261.0], [20.4, 261.0], [20.5, 261.0], [20.6, 261.0], [20.7, 262.0], [20.8, 262.0], [20.9, 262.0], [21.0, 262.0], [21.1, 262.0], [21.2, 263.0], [21.3, 263.0], [21.4, 263.0], [21.5, 264.0], [21.6, 264.0], [21.7, 264.0], [21.8, 264.0], [21.9, 264.0], [22.0, 265.0], [22.1, 265.0], [22.2, 265.0], [22.3, 266.0], [22.4, 266.0], [22.5, 266.0], [22.6, 266.0], [22.7, 267.0], [22.8, 267.0], [22.9, 267.0], [23.0, 267.0], [23.1, 267.0], [23.2, 268.0], [23.3, 268.0], [23.4, 268.0], [23.5, 268.0], [23.6, 268.0], [23.7, 269.0], [23.8, 269.0], [23.9, 269.0], [24.0, 269.0], [24.1, 270.0], [24.2, 270.0], [24.3, 270.0], [24.4, 271.0], [24.5, 271.0], [24.6, 271.0], [24.7, 271.0], [24.8, 271.0], [24.9, 272.0], [25.0, 272.0], [25.1, 272.0], [25.2, 272.0], [25.3, 272.0], [25.4, 273.0], [25.5, 273.0], [25.6, 273.0], [25.7, 273.0], [25.8, 274.0], [25.9, 274.0], [26.0, 274.0], [26.1, 274.0], [26.2, 275.0], [26.3, 275.0], [26.4, 275.0], [26.5, 275.0], [26.6, 276.0], [26.7, 276.0], [26.8, 276.0], [26.9, 276.0], [27.0, 277.0], [27.1, 277.0], [27.2, 277.0], [27.3, 277.0], [27.4, 277.0], [27.5, 278.0], [27.6, 278.0], [27.7, 278.0], [27.8, 278.0], [27.9, 279.0], [28.0, 279.0], [28.1, 279.0], [28.2, 279.0], [28.3, 280.0], [28.4, 280.0], [28.5, 280.0], [28.6, 280.0], [28.7, 281.0], [28.8, 281.0], [28.9, 281.0], [29.0, 281.0], [29.1, 281.0], [29.2, 282.0], [29.3, 282.0], [29.4, 282.0], [29.5, 282.0], [29.6, 283.0], [29.7, 283.0], [29.8, 283.0], [29.9, 283.0], [30.0, 283.0], [30.1, 284.0], [30.2, 284.0], [30.3, 284.0], [30.4, 284.0], [30.5, 284.0], [30.6, 285.0], [30.7, 285.0], [30.8, 285.0], [30.9, 286.0], [31.0, 286.0], [31.1, 286.0], [31.2, 286.0], [31.3, 287.0], [31.4, 287.0], [31.5, 287.0], [31.6, 287.0], [31.7, 287.0], [31.8, 288.0], [31.9, 288.0], [32.0, 288.0], [32.1, 289.0], [32.2, 289.0], [32.3, 289.0], [32.4, 289.0], [32.5, 289.0], [32.6, 290.0], [32.7, 290.0], [32.8, 290.0], [32.9, 291.0], [33.0, 291.0], [33.1, 291.0], [33.2, 291.0], [33.3, 292.0], [33.4, 292.0], [33.5, 292.0], [33.6, 293.0], [33.7, 293.0], [33.8, 293.0], [33.9, 293.0], [34.0, 294.0], [34.1, 294.0], [34.2, 294.0], [34.3, 295.0], [34.4, 295.0], [34.5, 295.0], [34.6, 296.0], [34.7, 296.0], [34.8, 296.0], [34.9, 296.0], [35.0, 297.0], [35.1, 297.0], [35.2, 298.0], [35.3, 298.0], [35.4, 298.0], [35.5, 299.0], [35.6, 299.0], [35.7, 299.0], [35.8, 300.0], [35.9, 300.0], [36.0, 300.0], [36.1, 301.0], [36.2, 301.0], [36.3, 301.0], [36.4, 302.0], [36.5, 302.0], [36.6, 302.0], [36.7, 303.0], [36.8, 303.0], [36.9, 303.0], [37.0, 303.0], [37.1, 304.0], [37.2, 304.0], [37.3, 304.0], [37.4, 305.0], [37.5, 305.0], [37.6, 305.0], [37.7, 306.0], [37.8, 306.0], [37.9, 306.0], [38.0, 307.0], [38.1, 307.0], [38.2, 307.0], [38.3, 307.0], [38.4, 308.0], [38.5, 308.0], [38.6, 308.0], [38.7, 309.0], [38.8, 309.0], [38.9, 309.0], [39.0, 309.0], [39.1, 310.0], [39.2, 310.0], [39.3, 310.0], [39.4, 311.0], [39.5, 311.0], [39.6, 311.0], [39.7, 312.0], [39.8, 312.0], [39.9, 312.0], [40.0, 313.0], [40.1, 313.0], [40.2, 314.0], [40.3, 314.0], [40.4, 314.0], [40.5, 315.0], [40.6, 315.0], [40.7, 316.0], [40.8, 316.0], [40.9, 317.0], [41.0, 317.0], [41.1, 317.0], [41.2, 318.0], [41.3, 318.0], [41.4, 318.0], [41.5, 319.0], [41.6, 319.0], [41.7, 320.0], [41.8, 320.0], [41.9, 321.0], [42.0, 321.0], [42.1, 322.0], [42.2, 322.0], [42.3, 322.0], [42.4, 323.0], [42.5, 323.0], [42.6, 323.0], [42.7, 324.0], [42.8, 324.0], [42.9, 325.0], [43.0, 325.0], [43.1, 326.0], [43.2, 326.0], [43.3, 326.0], [43.4, 327.0], [43.5, 327.0], [43.6, 328.0], [43.7, 328.0], [43.8, 329.0], [43.9, 329.0], [44.0, 330.0], [44.1, 330.0], [44.2, 331.0], [44.3, 331.0], [44.4, 331.0], [44.5, 332.0], [44.6, 332.0], [44.7, 333.0], [44.8, 333.0], [44.9, 334.0], [45.0, 334.0], [45.1, 335.0], [45.2, 335.0], [45.3, 336.0], [45.4, 336.0], [45.5, 337.0], [45.6, 337.0], [45.7, 337.0], [45.8, 338.0], [45.9, 338.0], [46.0, 339.0], [46.1, 339.0], [46.2, 340.0], [46.3, 340.0], [46.4, 341.0], [46.5, 341.0], [46.6, 342.0], [46.7, 342.0], [46.8, 342.0], [46.9, 343.0], [47.0, 343.0], [47.1, 343.0], [47.2, 344.0], [47.3, 344.0], [47.4, 344.0], [47.5, 345.0], [47.6, 345.0], [47.7, 346.0], [47.8, 346.0], [47.9, 347.0], [48.0, 347.0], [48.1, 347.0], [48.2, 348.0], [48.3, 349.0], [48.4, 350.0], [48.5, 350.0], [48.6, 350.0], [48.7, 351.0], [48.8, 351.0], [48.9, 352.0], [49.0, 353.0], [49.1, 353.0], [49.2, 354.0], [49.3, 354.0], [49.4, 355.0], [49.5, 355.0], [49.6, 356.0], [49.7, 356.0], [49.8, 356.0], [49.9, 357.0], [50.0, 358.0], [50.1, 358.0], [50.2, 359.0], [50.3, 359.0], [50.4, 360.0], [50.5, 360.0], [50.6, 361.0], [50.7, 361.0], [50.8, 362.0], [50.9, 362.0], [51.0, 363.0], [51.1, 363.0], [51.2, 364.0], [51.3, 364.0], [51.4, 364.0], [51.5, 365.0], [51.6, 365.0], [51.7, 366.0], [51.8, 366.0], [51.9, 367.0], [52.0, 367.0], [52.1, 368.0], [52.2, 368.0], [52.3, 369.0], [52.4, 369.0], [52.5, 369.0], [52.6, 370.0], [52.7, 370.0], [52.8, 370.0], [52.9, 371.0], [53.0, 371.0], [53.1, 372.0], [53.2, 372.0], [53.3, 373.0], [53.4, 373.0], [53.5, 374.0], [53.6, 374.0], [53.7, 375.0], [53.8, 375.0], [53.9, 376.0], [54.0, 376.0], [54.1, 377.0], [54.2, 378.0], [54.3, 378.0], [54.4, 379.0], [54.5, 380.0], [54.6, 380.0], [54.7, 381.0], [54.8, 381.0], [54.9, 382.0], [55.0, 382.0], [55.1, 383.0], [55.2, 383.0], [55.3, 384.0], [55.4, 384.0], [55.5, 385.0], [55.6, 385.0], [55.7, 386.0], [55.8, 386.0], [55.9, 387.0], [56.0, 388.0], [56.1, 388.0], [56.2, 389.0], [56.3, 389.0], [56.4, 389.0], [56.5, 390.0], [56.6, 391.0], [56.7, 391.0], [56.8, 392.0], [56.9, 393.0], [57.0, 393.0], [57.1, 393.0], [57.2, 394.0], [57.3, 395.0], [57.4, 395.0], [57.5, 396.0], [57.6, 397.0], [57.7, 397.0], [57.8, 398.0], [57.9, 398.0], [58.0, 399.0], [58.1, 399.0], [58.2, 400.0], [58.3, 401.0], [58.4, 401.0], [58.5, 401.0], [58.6, 402.0], [58.7, 403.0], [58.8, 403.0], [58.9, 404.0], [59.0, 404.0], [59.1, 405.0], [59.2, 405.0], [59.3, 406.0], [59.4, 406.0], [59.5, 407.0], [59.6, 407.0], [59.7, 407.0], [59.8, 408.0], [59.9, 408.0], [60.0, 409.0], [60.1, 409.0], [60.2, 409.0], [60.3, 410.0], [60.4, 410.0], [60.5, 411.0], [60.6, 411.0], [60.7, 412.0], [60.8, 412.0], [60.9, 412.0], [61.0, 413.0], [61.1, 413.0], [61.2, 414.0], [61.3, 414.0], [61.4, 414.0], [61.5, 415.0], [61.6, 415.0], [61.7, 416.0], [61.8, 417.0], [61.9, 417.0], [62.0, 418.0], [62.1, 418.0], [62.2, 419.0], [62.3, 419.0], [62.4, 419.0], [62.5, 420.0], [62.6, 420.0], [62.7, 420.0], [62.8, 421.0], [62.9, 421.0], [63.0, 422.0], [63.1, 423.0], [63.2, 423.0], [63.3, 424.0], [63.4, 424.0], [63.5, 425.0], [63.6, 426.0], [63.7, 427.0], [63.8, 427.0], [63.9, 428.0], [64.0, 428.0], [64.1, 429.0], [64.2, 429.0], [64.3, 430.0], [64.4, 430.0], [64.5, 431.0], [64.6, 431.0], [64.7, 432.0], [64.8, 432.0], [64.9, 433.0], [65.0, 434.0], [65.1, 434.0], [65.2, 435.0], [65.3, 435.0], [65.4, 436.0], [65.5, 437.0], [65.6, 437.0], [65.7, 438.0], [65.8, 438.0], [65.9, 439.0], [66.0, 439.0], [66.1, 440.0], [66.2, 441.0], [66.3, 441.0], [66.4, 442.0], [66.5, 442.0], [66.6, 443.0], [66.7, 443.0], [66.8, 443.0], [66.9, 444.0], [67.0, 445.0], [67.1, 445.0], [67.2, 446.0], [67.3, 446.0], [67.4, 447.0], [67.5, 447.0], [67.6, 448.0], [67.7, 448.0], [67.8, 449.0], [67.9, 449.0], [68.0, 450.0], [68.1, 450.0], [68.2, 451.0], [68.3, 451.0], [68.4, 452.0], [68.5, 452.0], [68.6, 453.0], [68.7, 453.0], [68.8, 454.0], [68.9, 454.0], [69.0, 455.0], [69.1, 455.0], [69.2, 456.0], [69.3, 456.0], [69.4, 456.0], [69.5, 457.0], [69.6, 458.0], [69.7, 458.0], [69.8, 459.0], [69.9, 459.0], [70.0, 460.0], [70.1, 461.0], [70.2, 461.0], [70.3, 461.0], [70.4, 462.0], [70.5, 462.0], [70.6, 463.0], [70.7, 464.0], [70.8, 464.0], [70.9, 465.0], [71.0, 465.0], [71.1, 466.0], [71.2, 467.0], [71.3, 467.0], [71.4, 468.0], [71.5, 468.0], [71.6, 468.0], [71.7, 469.0], [71.8, 469.0], [71.9, 470.0], [72.0, 470.0], [72.1, 471.0], [72.2, 471.0], [72.3, 472.0], [72.4, 472.0], [72.5, 472.0], [72.6, 473.0], [72.7, 474.0], [72.8, 474.0], [72.9, 475.0], [73.0, 475.0], [73.1, 476.0], [73.2, 476.0], [73.3, 477.0], [73.4, 477.0], [73.5, 478.0], [73.6, 478.0], [73.7, 479.0], [73.8, 480.0], [73.9, 480.0], [74.0, 481.0], [74.1, 481.0], [74.2, 482.0], [74.3, 482.0], [74.4, 483.0], [74.5, 483.0], [74.6, 484.0], [74.7, 484.0], [74.8, 485.0], [74.9, 485.0], [75.0, 486.0], [75.1, 486.0], [75.2, 486.0], [75.3, 487.0], [75.4, 487.0], [75.5, 488.0], [75.6, 488.0], [75.7, 489.0], [75.8, 489.0], [75.9, 490.0], [76.0, 490.0], [76.1, 490.0], [76.2, 491.0], [76.3, 491.0], [76.4, 491.0], [76.5, 492.0], [76.6, 492.0], [76.7, 493.0], [76.8, 493.0], [76.9, 493.0], [77.0, 494.0], [77.1, 494.0], [77.2, 494.0], [77.3, 495.0], [77.4, 495.0], [77.5, 496.0], [77.6, 496.0], [77.7, 497.0], [77.8, 497.0], [77.9, 497.0], [78.0, 498.0], [78.1, 498.0], [78.2, 499.0], [78.3, 499.0], [78.4, 500.0], [78.5, 500.0], [78.6, 501.0], [78.7, 501.0], [78.8, 501.0], [78.9, 502.0], [79.0, 502.0], [79.1, 502.0], [79.2, 503.0], [79.3, 503.0], [79.4, 504.0], [79.5, 504.0], [79.6, 505.0], [79.7, 505.0], [79.8, 505.0], [79.9, 506.0], [80.0, 506.0], [80.1, 507.0], [80.2, 507.0], [80.3, 508.0], [80.4, 508.0], [80.5, 509.0], [80.6, 509.0], [80.7, 510.0], [80.8, 510.0], [80.9, 510.0], [81.0, 511.0], [81.1, 511.0], [81.2, 512.0], [81.3, 512.0], [81.4, 512.0], [81.5, 513.0], [81.6, 514.0], [81.7, 514.0], [81.8, 514.0], [81.9, 515.0], [82.0, 515.0], [82.1, 516.0], [82.2, 516.0], [82.3, 517.0], [82.4, 517.0], [82.5, 517.0], [82.6, 518.0], [82.7, 518.0], [82.8, 519.0], [82.9, 519.0], [83.0, 520.0], [83.1, 520.0], [83.2, 521.0], [83.3, 521.0], [83.4, 521.0], [83.5, 522.0], [83.6, 522.0], [83.7, 523.0], [83.8, 523.0], [83.9, 523.0], [84.0, 524.0], [84.1, 524.0], [84.2, 525.0], [84.3, 525.0], [84.4, 526.0], [84.5, 526.0], [84.6, 527.0], [84.7, 527.0], [84.8, 528.0], [84.9, 528.0], [85.0, 529.0], [85.1, 530.0], [85.2, 530.0], [85.3, 531.0], [85.4, 531.0], [85.5, 532.0], [85.6, 532.0], [85.7, 533.0], [85.8, 534.0], [85.9, 534.0], [86.0, 535.0], [86.1, 535.0], [86.2, 536.0], [86.3, 536.0], [86.4, 537.0], [86.5, 537.0], [86.6, 538.0], [86.7, 538.0], [86.8, 539.0], [86.9, 540.0], [87.0, 540.0], [87.1, 541.0], [87.2, 541.0], [87.3, 542.0], [87.4, 543.0], [87.5, 544.0], [87.6, 544.0], [87.7, 545.0], [87.8, 545.0], [87.9, 546.0], [88.0, 547.0], [88.1, 548.0], [88.2, 548.0], [88.3, 549.0], [88.4, 550.0], [88.5, 551.0], [88.6, 551.0], [88.7, 552.0], [88.8, 553.0], [88.9, 554.0], [89.0, 555.0], [89.1, 555.0], [89.2, 556.0], [89.3, 557.0], [89.4, 558.0], [89.5, 558.0], [89.6, 559.0], [89.7, 560.0], [89.8, 560.0], [89.9, 561.0], [90.0, 562.0], [90.1, 563.0], [90.2, 564.0], [90.3, 564.0], [90.4, 565.0], [90.5, 566.0], [90.6, 567.0], [90.7, 567.0], [90.8, 568.0], [90.9, 569.0], [91.0, 570.0], [91.1, 570.0], [91.2, 571.0], [91.3, 572.0], [91.4, 572.0], [91.5, 573.0], [91.6, 574.0], [91.7, 575.0], [91.8, 576.0], [91.9, 577.0], [92.0, 577.0], [92.1, 578.0], [92.2, 579.0], [92.3, 580.0], [92.4, 581.0], [92.5, 582.0], [92.6, 583.0], [92.7, 584.0], [92.8, 585.0], [92.9, 586.0], [93.0, 586.0], [93.1, 587.0], [93.2, 588.0], [93.3, 589.0], [93.4, 591.0], [93.5, 591.0], [93.6, 592.0], [93.7, 593.0], [93.8, 594.0], [93.9, 594.0], [94.0, 595.0], [94.1, 596.0], [94.2, 597.0], [94.3, 598.0], [94.4, 600.0], [94.5, 601.0], [94.6, 602.0], [94.7, 603.0], [94.8, 604.0], [94.9, 605.0], [95.0, 607.0], [95.1, 608.0], [95.2, 610.0], [95.3, 611.0], [95.4, 612.0], [95.5, 613.0], [95.6, 614.0], [95.7, 616.0], [95.8, 617.0], [95.9, 619.0], [96.0, 619.0], [96.1, 621.0], [96.2, 622.0], [96.3, 623.0], [96.4, 625.0], [96.5, 627.0], [96.6, 627.0], [96.7, 629.0], [96.8, 631.0], [96.9, 632.0], [97.0, 635.0], [97.1, 636.0], [97.2, 638.0], [97.3, 641.0], [97.4, 643.0], [97.5, 645.0], [97.6, 646.0], [97.7, 648.0], [97.8, 651.0], [97.9, 653.0], [98.0, 655.0], [98.1, 657.0], [98.2, 660.0], [98.3, 663.0], [98.4, 666.0], [98.5, 670.0], [98.6, 676.0], [98.7, 681.0], [98.8, 686.0], [98.9, 691.0], [99.0, 696.0], [99.1, 702.0], [99.2, 710.0], [99.3, 716.0], [99.4, 721.0], [99.5, 727.0], [99.6, 741.0], [99.7, 763.0], [99.8, 793.0], [99.9, 808.0], [100.0, 1550.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 4895.0, "series": [{"data": [[0.0, 96.0], [600.0, 704.0], [300.0, 3384.0], [700.0, 120.0], [1500.0, 1.0], [400.0, 3059.0], [100.0, 411.0], [200.0, 4895.0], [800.0, 21.0], [900.0, 1.0], [500.0, 2426.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1500.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 11877.0, "series": [{"data": [[0.0, 11877.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 3240.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 1.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 47.32034346103045, "minX": 1.79684448E12, "maxY": 50.0, "series": [{"data": [[1.7968446E12, 48.942508710801405], [1.79684454E12, 50.0], [1.79684448E12, 47.32034346103045]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968446E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 84.82758620689656, "minX": 1.0, "maxY": 533.2, "series": [{"data": [[32.0, 377.2173913043479], [33.0, 258.2916666666667], [34.0, 284.6111111111111], [35.0, 419.90909090909093], [36.0, 501.3333333333334], [37.0, 477.5714285714286], [38.0, 475.7692307692308], [39.0, 390.2972972972973], [40.0, 222.58333333333334], [41.0, 264.70000000000005], [42.0, 406.7], [43.0, 466.6666666666667], [44.0, 345.17857142857144], [45.0, 279.15384615384613], [46.0, 246.82857142857142], [47.0, 274.19230769230774], [48.0, 347.2307692307692], [49.0, 533.2], [50.0, 386.65132917163385], [4.0, 280.6666666666667], [8.0, 406.75000000000006], [9.0, 120.44444444444444], [10.0, 118.91666666666669], [11.0, 106.04347826086958], [12.0, 146.43478260869566], [13.0, 84.82758620689656], [14.0, 99.81481481481481], [15.0, 199.50000000000003], [16.0, 192.125], [1.0, 288.0], [17.0, 334.0], [18.0, 251.68181818181813], [19.0, 222.33333333333331], [20.0, 134.0], [21.0, 208.81818181818178], [22.0, 340.45454545454544], [23.0, 364.1818181818182], [24.0, 250.4722222222223], [25.0, 174.91304347826085], [26.0, 221.99999999999997], [27.0, 212.62857142857146], [28.0, 221.23076923076925], [29.0, 355.2], [30.0, 299.7083333333333], [31.0, 317.40000000000003]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.84627596242855, 380.1267363407867]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 3405.733333333333, "minX": 1.79684448E12, "maxY": 36506.13333333333, "series": [{"data": [[1.7968446E12, 5295.25], [1.79684454E12, 36506.13333333333], [1.79684448E12, 27936.366666666665]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968446E12, 3405.733333333333], [1.79684454E12, 23478.2], [1.79684448E12, 17966.133333333335]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968446E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 365.598745046236, "minX": 1.79684448E12, "maxY": 466.02003484320545, "series": [{"data": [[1.7968446E12, 466.02003484320545], [1.79684454E12, 378.784306292645], [1.79684448E12, 365.598745046236]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968446E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 365.5718295904899, "minX": 1.79684448E12, "maxY": 466.01480836236993, "series": [{"data": [[1.7968446E12, 466.01480836236993], [1.79684454E12, 378.77723022491807], [1.79684448E12, 365.5718295904899]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968446E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79684448E12, "maxY": 2.0165125495376595, "series": [{"data": [[1.7968446E12, 0.0], [1.79684454E12, 1.5236290118776898], [1.79684448E12, 2.0165125495376595]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968446E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 33.0, "minX": 1.79684448E12, "maxY": 1550.0, "series": [{"data": [[1.7968446E12, 821.0], [1.79684454E12, 951.0], [1.79684448E12, 1550.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968446E12, 611.0], [1.79684454E12, 559.0], [1.79684448E12, 539.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968446E12, 808.0], [1.79684454E12, 651.0], [1.79684448E12, 706.7200000000012]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968446E12, 700.55], [1.79684454E12, 599.25], [1.79684448E12, 602.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968446E12, 191.0], [1.79684454E12, 171.0], [1.79684448E12, 33.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968446E12, 484.0], [1.79684454E12, 356.0], [1.79684448E12, 331.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968446E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 87.0, "minX": 8.0, "maxY": 753.0, "series": [{"data": [[8.0, 572.0], [70.0, 629.0], [77.0, 161.0], [79.0, 181.0], [78.0, 753.0], [76.0, 605.0], [86.0, 87.0], [87.0, 553.0], [90.0, 558.0], [89.0, 520.0], [95.0, 504.0], [94.0, 556.0], [93.0, 487.0], [92.0, 529.0], [97.0, 487.0], [99.0, 490.0], [96.0, 541.5], [103.0, 526.0], [100.0, 456.0], [101.0, 497.0], [106.0, 444.5], [104.0, 479.0], [107.0, 476.0], [109.0, 481.5], [111.0, 438.0], [108.0, 465.0], [110.0, 351.5], [115.0, 427.0], [113.0, 430.0], [117.0, 391.0], [120.0, 188.5], [121.0, 398.5], [123.0, 436.0], [126.0, 484.0], [134.0, 328.5], [128.0, 332.0], [130.0, 369.5], [129.0, 347.0], [143.0, 277.0], [141.0, 306.0], [137.0, 293.0], [140.0, 342.0], [138.0, 433.5], [151.0, 284.0], [144.0, 344.5], [146.0, 288.0], [148.0, 363.5], [149.0, 317.0], [147.0, 318.0], [157.0, 290.0], [156.0, 293.5], [158.0, 302.5], [152.0, 332.0], [153.0, 257.0], [162.0, 273.0], [163.0, 304.0], [164.0, 294.5], [161.0, 310.0], [160.0, 308.5], [166.0, 258.0], [165.0, 285.0], [175.0, 284.0], [170.0, 255.5], [172.0, 243.0], [174.0, 264.5], [181.0, 295.0], [182.0, 251.5], [199.0, 234.0], [198.0, 259.5], [200.0, 228.0], [216.0, 228.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 216.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 87.0, "minX": 8.0, "maxY": 753.0, "series": [{"data": [[8.0, 564.0], [70.0, 629.0], [77.0, 161.0], [79.0, 181.0], [78.0, 753.0], [76.0, 605.0], [86.0, 87.0], [87.0, 553.0], [90.0, 558.0], [89.0, 520.0], [95.0, 504.0], [94.0, 556.0], [93.0, 487.0], [92.0, 529.0], [97.0, 487.0], [99.0, 490.0], [96.0, 541.5], [103.0, 526.0], [100.0, 456.0], [101.0, 496.0], [106.0, 444.5], [104.0, 479.0], [107.0, 476.0], [109.0, 481.5], [111.0, 438.0], [108.0, 465.0], [110.0, 351.5], [115.0, 427.0], [113.0, 430.0], [117.0, 391.0], [120.0, 188.5], [121.0, 398.5], [123.0, 436.0], [126.0, 484.0], [134.0, 328.5], [128.0, 332.0], [130.0, 369.5], [129.0, 347.0], [143.0, 277.0], [141.0, 306.0], [137.0, 293.0], [140.0, 342.0], [138.0, 433.5], [151.0, 284.0], [144.0, 344.5], [146.0, 288.0], [148.0, 363.5], [149.0, 317.0], [147.0, 318.0], [157.0, 290.0], [156.0, 293.5], [158.0, 302.5], [152.0, 332.0], [153.0, 257.0], [162.0, 273.0], [163.0, 304.0], [164.0, 294.5], [161.0, 310.0], [160.0, 308.5], [166.0, 258.0], [165.0, 285.0], [175.0, 284.0], [170.0, 255.5], [172.0, 243.0], [174.0, 264.5], [181.0, 295.0], [182.0, 251.5], [199.0, 234.0], [198.0, 259.5], [200.0, 228.0], [216.0, 228.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 216.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 18.3, "minX": 1.79684448E12, "maxY": 131.9, "series": [{"data": [[1.7968446E12, 18.3], [1.79684454E12, 131.9], [1.79684448E12, 101.76666666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968446E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 19.133333333333333, "minX": 1.79684448E12, "maxY": 131.9, "series": [{"data": [[1.7968446E12, 19.133333333333333], [1.79684454E12, 131.9], [1.79684448E12, 100.93333333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7968446E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 19.133333333333333, "minX": 1.79684448E12, "maxY": 131.9, "series": [{"data": [[1.7968446E12, 19.133333333333333], [1.79684454E12, 131.9], [1.79684448E12, 100.93333333333334]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968446E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 19.133333333333333, "minX": 1.79684448E12, "maxY": 131.9, "series": [{"data": [[1.7968446E12, 19.133333333333333], [1.79684454E12, 131.9], [1.79684448E12, 100.93333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7968446E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

