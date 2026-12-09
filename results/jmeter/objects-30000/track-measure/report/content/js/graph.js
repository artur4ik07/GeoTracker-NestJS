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
        data: {"result": {"minY": 36.0, "minX": 0.0, "maxY": 1125.0, "series": [{"data": [[0.0, 36.0], [0.1, 51.0], [0.2, 58.0], [0.3, 63.0], [0.4, 69.0], [0.5, 74.0], [0.6, 79.0], [0.7, 85.0], [0.8, 93.0], [0.9, 99.0], [1.0, 103.0], [1.1, 109.0], [1.2, 113.0], [1.3, 117.0], [1.4, 121.0], [1.5, 126.0], [1.6, 131.0], [1.7, 134.0], [1.8, 137.0], [1.9, 142.0], [2.0, 144.0], [2.1, 149.0], [2.2, 153.0], [2.3, 156.0], [2.4, 160.0], [2.5, 164.0], [2.6, 169.0], [2.7, 174.0], [2.8, 179.0], [2.9, 185.0], [3.0, 190.0], [3.1, 195.0], [3.2, 200.0], [3.3, 207.0], [3.4, 213.0], [3.5, 216.0], [3.6, 219.0], [3.7, 223.0], [3.8, 227.0], [3.9, 231.0], [4.0, 236.0], [4.1, 243.0], [4.2, 246.0], [4.3, 248.0], [4.4, 251.0], [4.5, 254.0], [4.6, 257.0], [4.7, 262.0], [4.8, 268.0], [4.9, 270.0], [5.0, 276.0], [5.1, 281.0], [5.2, 283.0], [5.3, 285.0], [5.4, 286.0], [5.5, 289.0], [5.6, 292.0], [5.7, 294.0], [5.8, 296.0], [5.9, 296.0], [6.0, 297.0], [6.1, 299.0], [6.2, 300.0], [6.3, 301.0], [6.4, 302.0], [6.5, 303.0], [6.6, 304.0], [6.7, 305.0], [6.8, 306.0], [6.9, 306.0], [7.0, 307.0], [7.1, 308.0], [7.2, 309.0], [7.3, 309.0], [7.4, 309.0], [7.5, 310.0], [7.6, 310.0], [7.7, 311.0], [7.8, 311.0], [7.9, 312.0], [8.0, 312.0], [8.1, 312.0], [8.2, 313.0], [8.3, 313.0], [8.4, 314.0], [8.5, 314.0], [8.6, 314.0], [8.7, 315.0], [8.8, 315.0], [8.9, 315.0], [9.0, 316.0], [9.1, 316.0], [9.2, 316.0], [9.3, 317.0], [9.4, 317.0], [9.5, 317.0], [9.6, 317.0], [9.7, 318.0], [9.8, 318.0], [9.9, 318.0], [10.0, 318.0], [10.1, 319.0], [10.2, 319.0], [10.3, 319.0], [10.4, 320.0], [10.5, 320.0], [10.6, 320.0], [10.7, 320.0], [10.8, 321.0], [10.9, 321.0], [11.0, 321.0], [11.1, 321.0], [11.2, 321.0], [11.3, 322.0], [11.4, 322.0], [11.5, 322.0], [11.6, 322.0], [11.7, 322.0], [11.8, 322.0], [11.9, 323.0], [12.0, 323.0], [12.1, 323.0], [12.2, 323.0], [12.3, 324.0], [12.4, 324.0], [12.5, 324.0], [12.6, 324.0], [12.7, 325.0], [12.8, 325.0], [12.9, 325.0], [13.0, 325.0], [13.1, 326.0], [13.2, 326.0], [13.3, 326.0], [13.4, 326.0], [13.5, 326.0], [13.6, 327.0], [13.7, 327.0], [13.8, 327.0], [13.9, 327.0], [14.0, 327.0], [14.1, 327.0], [14.2, 327.0], [14.3, 328.0], [14.4, 328.0], [14.5, 328.0], [14.6, 328.0], [14.7, 328.0], [14.8, 329.0], [14.9, 329.0], [15.0, 329.0], [15.1, 329.0], [15.2, 329.0], [15.3, 330.0], [15.4, 330.0], [15.5, 330.0], [15.6, 330.0], [15.7, 330.0], [15.8, 330.0], [15.9, 330.0], [16.0, 331.0], [16.1, 331.0], [16.2, 331.0], [16.3, 331.0], [16.4, 331.0], [16.5, 331.0], [16.6, 332.0], [16.7, 332.0], [16.8, 332.0], [16.9, 332.0], [17.0, 332.0], [17.1, 332.0], [17.2, 332.0], [17.3, 333.0], [17.4, 333.0], [17.5, 333.0], [17.6, 333.0], [17.7, 333.0], [17.8, 333.0], [17.9, 333.0], [18.0, 333.0], [18.1, 334.0], [18.2, 334.0], [18.3, 334.0], [18.4, 334.0], [18.5, 334.0], [18.6, 334.0], [18.7, 334.0], [18.8, 335.0], [18.9, 335.0], [19.0, 335.0], [19.1, 335.0], [19.2, 335.0], [19.3, 335.0], [19.4, 336.0], [19.5, 336.0], [19.6, 336.0], [19.7, 336.0], [19.8, 336.0], [19.9, 336.0], [20.0, 336.0], [20.1, 337.0], [20.2, 337.0], [20.3, 337.0], [20.4, 337.0], [20.5, 337.0], [20.6, 337.0], [20.7, 338.0], [20.8, 338.0], [20.9, 338.0], [21.0, 338.0], [21.1, 338.0], [21.2, 339.0], [21.3, 339.0], [21.4, 339.0], [21.5, 339.0], [21.6, 339.0], [21.7, 339.0], [21.8, 340.0], [21.9, 340.0], [22.0, 340.0], [22.1, 340.0], [22.2, 340.0], [22.3, 340.0], [22.4, 341.0], [22.5, 341.0], [22.6, 341.0], [22.7, 341.0], [22.8, 341.0], [22.9, 341.0], [23.0, 341.0], [23.1, 341.0], [23.2, 342.0], [23.3, 342.0], [23.4, 342.0], [23.5, 342.0], [23.6, 342.0], [23.7, 342.0], [23.8, 343.0], [23.9, 343.0], [24.0, 343.0], [24.1, 343.0], [24.2, 343.0], [24.3, 343.0], [24.4, 343.0], [24.5, 343.0], [24.6, 344.0], [24.7, 344.0], [24.8, 344.0], [24.9, 344.0], [25.0, 344.0], [25.1, 344.0], [25.2, 344.0], [25.3, 345.0], [25.4, 345.0], [25.5, 345.0], [25.6, 345.0], [25.7, 345.0], [25.8, 345.0], [25.9, 345.0], [26.0, 345.0], [26.1, 345.0], [26.2, 346.0], [26.3, 346.0], [26.4, 346.0], [26.5, 346.0], [26.6, 346.0], [26.7, 346.0], [26.8, 346.0], [26.9, 346.0], [27.0, 347.0], [27.1, 347.0], [27.2, 347.0], [27.3, 347.0], [27.4, 347.0], [27.5, 347.0], [27.6, 347.0], [27.7, 347.0], [27.8, 348.0], [27.9, 348.0], [28.0, 348.0], [28.1, 348.0], [28.2, 348.0], [28.3, 348.0], [28.4, 348.0], [28.5, 349.0], [28.6, 349.0], [28.7, 349.0], [28.8, 349.0], [28.9, 349.0], [29.0, 349.0], [29.1, 349.0], [29.2, 349.0], [29.3, 350.0], [29.4, 350.0], [29.5, 350.0], [29.6, 350.0], [29.7, 350.0], [29.8, 350.0], [29.9, 350.0], [30.0, 351.0], [30.1, 351.0], [30.2, 351.0], [30.3, 351.0], [30.4, 351.0], [30.5, 351.0], [30.6, 351.0], [30.7, 352.0], [30.8, 352.0], [30.9, 352.0], [31.0, 352.0], [31.1, 352.0], [31.2, 352.0], [31.3, 352.0], [31.4, 353.0], [31.5, 353.0], [31.6, 353.0], [31.7, 353.0], [31.8, 353.0], [31.9, 353.0], [32.0, 353.0], [32.1, 354.0], [32.2, 354.0], [32.3, 354.0], [32.4, 354.0], [32.5, 354.0], [32.6, 354.0], [32.7, 354.0], [32.8, 355.0], [32.9, 355.0], [33.0, 355.0], [33.1, 355.0], [33.2, 355.0], [33.3, 355.0], [33.4, 356.0], [33.5, 356.0], [33.6, 356.0], [33.7, 356.0], [33.8, 356.0], [33.9, 356.0], [34.0, 356.0], [34.1, 357.0], [34.2, 357.0], [34.3, 357.0], [34.4, 357.0], [34.5, 357.0], [34.6, 358.0], [34.7, 358.0], [34.8, 358.0], [34.9, 358.0], [35.0, 358.0], [35.1, 358.0], [35.2, 358.0], [35.3, 359.0], [35.4, 359.0], [35.5, 359.0], [35.6, 359.0], [35.7, 359.0], [35.8, 360.0], [35.9, 360.0], [36.0, 360.0], [36.1, 360.0], [36.2, 360.0], [36.3, 360.0], [36.4, 360.0], [36.5, 361.0], [36.6, 361.0], [36.7, 361.0], [36.8, 361.0], [36.9, 361.0], [37.0, 361.0], [37.1, 362.0], [37.2, 362.0], [37.3, 362.0], [37.4, 362.0], [37.5, 362.0], [37.6, 363.0], [37.7, 363.0], [37.8, 363.0], [37.9, 363.0], [38.0, 363.0], [38.1, 363.0], [38.2, 364.0], [38.3, 364.0], [38.4, 364.0], [38.5, 364.0], [38.6, 364.0], [38.7, 364.0], [38.8, 365.0], [38.9, 365.0], [39.0, 365.0], [39.1, 365.0], [39.2, 366.0], [39.3, 366.0], [39.4, 366.0], [39.5, 366.0], [39.6, 366.0], [39.7, 367.0], [39.8, 367.0], [39.9, 367.0], [40.0, 367.0], [40.1, 367.0], [40.2, 368.0], [40.3, 368.0], [40.4, 368.0], [40.5, 368.0], [40.6, 368.0], [40.7, 369.0], [40.8, 369.0], [40.9, 369.0], [41.0, 369.0], [41.1, 369.0], [41.2, 370.0], [41.3, 370.0], [41.4, 370.0], [41.5, 370.0], [41.6, 371.0], [41.7, 371.0], [41.8, 371.0], [41.9, 371.0], [42.0, 372.0], [42.1, 372.0], [42.2, 372.0], [42.3, 373.0], [42.4, 373.0], [42.5, 373.0], [42.6, 373.0], [42.7, 374.0], [42.8, 374.0], [42.9, 374.0], [43.0, 374.0], [43.1, 375.0], [43.2, 375.0], [43.3, 375.0], [43.4, 376.0], [43.5, 376.0], [43.6, 376.0], [43.7, 376.0], [43.8, 377.0], [43.9, 377.0], [44.0, 377.0], [44.1, 378.0], [44.2, 378.0], [44.3, 378.0], [44.4, 378.0], [44.5, 378.0], [44.6, 379.0], [44.7, 379.0], [44.8, 379.0], [44.9, 379.0], [45.0, 380.0], [45.1, 380.0], [45.2, 380.0], [45.3, 381.0], [45.4, 381.0], [45.5, 381.0], [45.6, 381.0], [45.7, 382.0], [45.8, 382.0], [45.9, 382.0], [46.0, 382.0], [46.1, 383.0], [46.2, 383.0], [46.3, 383.0], [46.4, 383.0], [46.5, 384.0], [46.6, 384.0], [46.7, 385.0], [46.8, 385.0], [46.9, 385.0], [47.0, 385.0], [47.1, 386.0], [47.2, 386.0], [47.3, 386.0], [47.4, 387.0], [47.5, 387.0], [47.6, 387.0], [47.7, 388.0], [47.8, 388.0], [47.9, 388.0], [48.0, 389.0], [48.1, 389.0], [48.2, 389.0], [48.3, 389.0], [48.4, 390.0], [48.5, 390.0], [48.6, 390.0], [48.7, 391.0], [48.8, 391.0], [48.9, 391.0], [49.0, 392.0], [49.1, 392.0], [49.2, 392.0], [49.3, 393.0], [49.4, 393.0], [49.5, 394.0], [49.6, 394.0], [49.7, 394.0], [49.8, 395.0], [49.9, 395.0], [50.0, 396.0], [50.1, 396.0], [50.2, 396.0], [50.3, 397.0], [50.4, 397.0], [50.5, 397.0], [50.6, 398.0], [50.7, 398.0], [50.8, 398.0], [50.9, 399.0], [51.0, 399.0], [51.1, 400.0], [51.2, 400.0], [51.3, 400.0], [51.4, 401.0], [51.5, 401.0], [51.6, 402.0], [51.7, 402.0], [51.8, 402.0], [51.9, 403.0], [52.0, 403.0], [52.1, 404.0], [52.2, 404.0], [52.3, 404.0], [52.4, 405.0], [52.5, 405.0], [52.6, 406.0], [52.7, 406.0], [52.8, 406.0], [52.9, 407.0], [53.0, 407.0], [53.1, 407.0], [53.2, 408.0], [53.3, 408.0], [53.4, 408.0], [53.5, 409.0], [53.6, 409.0], [53.7, 410.0], [53.8, 410.0], [53.9, 411.0], [54.0, 411.0], [54.1, 412.0], [54.2, 412.0], [54.3, 413.0], [54.4, 413.0], [54.5, 414.0], [54.6, 414.0], [54.7, 415.0], [54.8, 415.0], [54.9, 415.0], [55.0, 416.0], [55.1, 417.0], [55.2, 417.0], [55.3, 418.0], [55.4, 418.0], [55.5, 419.0], [55.6, 419.0], [55.7, 419.0], [55.8, 420.0], [55.9, 420.0], [56.0, 421.0], [56.1, 421.0], [56.2, 422.0], [56.3, 422.0], [56.4, 423.0], [56.5, 424.0], [56.6, 425.0], [56.7, 425.0], [56.8, 425.0], [56.9, 426.0], [57.0, 426.0], [57.1, 427.0], [57.2, 427.0], [57.3, 428.0], [57.4, 428.0], [57.5, 429.0], [57.6, 429.0], [57.7, 429.0], [57.8, 430.0], [57.9, 430.0], [58.0, 431.0], [58.1, 431.0], [58.2, 432.0], [58.3, 432.0], [58.4, 433.0], [58.5, 433.0], [58.6, 434.0], [58.7, 434.0], [58.8, 435.0], [58.9, 436.0], [59.0, 436.0], [59.1, 437.0], [59.2, 438.0], [59.3, 439.0], [59.4, 439.0], [59.5, 440.0], [59.6, 440.0], [59.7, 441.0], [59.8, 442.0], [59.9, 442.0], [60.0, 443.0], [60.1, 443.0], [60.2, 444.0], [60.3, 445.0], [60.4, 446.0], [60.5, 446.0], [60.6, 447.0], [60.7, 448.0], [60.8, 449.0], [60.9, 449.0], [61.0, 450.0], [61.1, 450.0], [61.2, 451.0], [61.3, 452.0], [61.4, 453.0], [61.5, 454.0], [61.6, 454.0], [61.7, 455.0], [61.8, 456.0], [61.9, 456.0], [62.0, 457.0], [62.1, 457.0], [62.2, 458.0], [62.3, 459.0], [62.4, 459.0], [62.5, 460.0], [62.6, 461.0], [62.7, 462.0], [62.8, 462.0], [62.9, 463.0], [63.0, 463.0], [63.1, 464.0], [63.2, 465.0], [63.3, 465.0], [63.4, 466.0], [63.5, 467.0], [63.6, 467.0], [63.7, 468.0], [63.8, 468.0], [63.9, 469.0], [64.0, 469.0], [64.1, 470.0], [64.2, 471.0], [64.3, 471.0], [64.4, 472.0], [64.5, 473.0], [64.6, 473.0], [64.7, 474.0], [64.8, 475.0], [64.9, 475.0], [65.0, 476.0], [65.1, 477.0], [65.2, 478.0], [65.3, 478.0], [65.4, 479.0], [65.5, 479.0], [65.6, 480.0], [65.7, 480.0], [65.8, 480.0], [65.9, 481.0], [66.0, 481.0], [66.1, 482.0], [66.2, 483.0], [66.3, 483.0], [66.4, 484.0], [66.5, 484.0], [66.6, 485.0], [66.7, 486.0], [66.8, 486.0], [66.9, 487.0], [67.0, 487.0], [67.1, 487.0], [67.2, 488.0], [67.3, 489.0], [67.4, 489.0], [67.5, 489.0], [67.6, 490.0], [67.7, 490.0], [67.8, 491.0], [67.9, 491.0], [68.0, 491.0], [68.1, 491.0], [68.2, 492.0], [68.3, 492.0], [68.4, 492.0], [68.5, 493.0], [68.6, 493.0], [68.7, 494.0], [68.8, 494.0], [68.9, 495.0], [69.0, 495.0], [69.1, 495.0], [69.2, 495.0], [69.3, 496.0], [69.4, 496.0], [69.5, 497.0], [69.6, 497.0], [69.7, 497.0], [69.8, 498.0], [69.9, 498.0], [70.0, 499.0], [70.1, 499.0], [70.2, 499.0], [70.3, 499.0], [70.4, 500.0], [70.5, 500.0], [70.6, 501.0], [70.7, 501.0], [70.8, 501.0], [70.9, 501.0], [71.0, 502.0], [71.1, 502.0], [71.2, 502.0], [71.3, 503.0], [71.4, 503.0], [71.5, 503.0], [71.6, 504.0], [71.7, 504.0], [71.8, 504.0], [71.9, 505.0], [72.0, 505.0], [72.1, 505.0], [72.2, 506.0], [72.3, 506.0], [72.4, 507.0], [72.5, 507.0], [72.6, 507.0], [72.7, 508.0], [72.8, 508.0], [72.9, 508.0], [73.0, 509.0], [73.1, 509.0], [73.2, 509.0], [73.3, 510.0], [73.4, 510.0], [73.5, 510.0], [73.6, 511.0], [73.7, 511.0], [73.8, 511.0], [73.9, 511.0], [74.0, 512.0], [74.1, 512.0], [74.2, 512.0], [74.3, 513.0], [74.4, 513.0], [74.5, 513.0], [74.6, 514.0], [74.7, 514.0], [74.8, 514.0], [74.9, 514.0], [75.0, 515.0], [75.1, 515.0], [75.2, 516.0], [75.3, 516.0], [75.4, 516.0], [75.5, 517.0], [75.6, 517.0], [75.7, 517.0], [75.8, 517.0], [75.9, 518.0], [76.0, 518.0], [76.1, 519.0], [76.2, 519.0], [76.3, 519.0], [76.4, 519.0], [76.5, 520.0], [76.6, 520.0], [76.7, 520.0], [76.8, 521.0], [76.9, 521.0], [77.0, 522.0], [77.1, 522.0], [77.2, 522.0], [77.3, 523.0], [77.4, 523.0], [77.5, 523.0], [77.6, 524.0], [77.7, 524.0], [77.8, 524.0], [77.9, 525.0], [78.0, 525.0], [78.1, 525.0], [78.2, 526.0], [78.3, 526.0], [78.4, 527.0], [78.5, 527.0], [78.6, 527.0], [78.7, 527.0], [78.8, 528.0], [78.9, 528.0], [79.0, 528.0], [79.1, 529.0], [79.2, 529.0], [79.3, 529.0], [79.4, 530.0], [79.5, 530.0], [79.6, 531.0], [79.7, 531.0], [79.8, 531.0], [79.9, 532.0], [80.0, 532.0], [80.1, 532.0], [80.2, 533.0], [80.3, 533.0], [80.4, 534.0], [80.5, 534.0], [80.6, 534.0], [80.7, 535.0], [80.8, 535.0], [80.9, 535.0], [81.0, 535.0], [81.1, 536.0], [81.2, 536.0], [81.3, 537.0], [81.4, 537.0], [81.5, 538.0], [81.6, 538.0], [81.7, 539.0], [81.8, 539.0], [81.9, 540.0], [82.0, 540.0], [82.1, 541.0], [82.2, 541.0], [82.3, 542.0], [82.4, 542.0], [82.5, 543.0], [82.6, 543.0], [82.7, 544.0], [82.8, 544.0], [82.9, 545.0], [83.0, 545.0], [83.1, 546.0], [83.2, 546.0], [83.3, 547.0], [83.4, 548.0], [83.5, 548.0], [83.6, 549.0], [83.7, 550.0], [83.8, 551.0], [83.9, 551.0], [84.0, 552.0], [84.1, 553.0], [84.2, 554.0], [84.3, 555.0], [84.4, 555.0], [84.5, 556.0], [84.6, 557.0], [84.7, 557.0], [84.8, 559.0], [84.9, 560.0], [85.0, 561.0], [85.1, 561.0], [85.2, 562.0], [85.3, 563.0], [85.4, 563.0], [85.5, 564.0], [85.6, 565.0], [85.7, 566.0], [85.8, 566.0], [85.9, 567.0], [86.0, 568.0], [86.1, 568.0], [86.2, 569.0], [86.3, 570.0], [86.4, 571.0], [86.5, 571.0], [86.6, 572.0], [86.7, 573.0], [86.8, 574.0], [86.9, 575.0], [87.0, 577.0], [87.1, 578.0], [87.2, 579.0], [87.3, 580.0], [87.4, 582.0], [87.5, 583.0], [87.6, 584.0], [87.7, 585.0], [87.8, 586.0], [87.9, 588.0], [88.0, 589.0], [88.1, 591.0], [88.2, 592.0], [88.3, 593.0], [88.4, 594.0], [88.5, 596.0], [88.6, 597.0], [88.7, 598.0], [88.8, 599.0], [88.9, 601.0], [89.0, 602.0], [89.1, 603.0], [89.2, 605.0], [89.3, 606.0], [89.4, 607.0], [89.5, 609.0], [89.6, 610.0], [89.7, 612.0], [89.8, 613.0], [89.9, 614.0], [90.0, 614.0], [90.1, 616.0], [90.2, 617.0], [90.3, 618.0], [90.4, 619.0], [90.5, 620.0], [90.6, 621.0], [90.7, 623.0], [90.8, 624.0], [90.9, 626.0], [91.0, 627.0], [91.1, 629.0], [91.2, 630.0], [91.3, 631.0], [91.4, 633.0], [91.5, 635.0], [91.6, 637.0], [91.7, 639.0], [91.8, 641.0], [91.9, 643.0], [92.0, 645.0], [92.1, 647.0], [92.2, 649.0], [92.3, 651.0], [92.4, 654.0], [92.5, 655.0], [92.6, 657.0], [92.7, 658.0], [92.8, 660.0], [92.9, 660.0], [93.0, 661.0], [93.1, 663.0], [93.2, 664.0], [93.3, 668.0], [93.4, 669.0], [93.5, 671.0], [93.6, 672.0], [93.7, 673.0], [93.8, 675.0], [93.9, 676.0], [94.0, 678.0], [94.1, 680.0], [94.2, 682.0], [94.3, 683.0], [94.4, 684.0], [94.5, 686.0], [94.6, 688.0], [94.7, 690.0], [94.8, 691.0], [94.9, 693.0], [95.0, 695.0], [95.1, 697.0], [95.2, 701.0], [95.3, 705.0], [95.4, 708.0], [95.5, 709.0], [95.6, 712.0], [95.7, 714.0], [95.8, 717.0], [95.9, 719.0], [96.0, 723.0], [96.1, 724.0], [96.2, 728.0], [96.3, 730.0], [96.4, 731.0], [96.5, 734.0], [96.6, 736.0], [96.7, 738.0], [96.8, 740.0], [96.9, 743.0], [97.0, 746.0], [97.1, 748.0], [97.2, 752.0], [97.3, 756.0], [97.4, 758.0], [97.5, 761.0], [97.6, 763.0], [97.7, 766.0], [97.8, 769.0], [97.9, 773.0], [98.0, 777.0], [98.1, 780.0], [98.2, 784.0], [98.3, 787.0], [98.4, 790.0], [98.5, 793.0], [98.6, 796.0], [98.7, 800.0], [98.8, 804.0], [98.9, 809.0], [99.0, 815.0], [99.1, 823.0], [99.2, 827.0], [99.3, 837.0], [99.4, 841.0], [99.5, 846.0], [99.6, 855.0], [99.7, 865.0], [99.8, 902.0], [99.9, 918.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 5961.0, "series": [{"data": [[0.0, 120.0], [1100.0, 1.0], [600.0, 845.0], [300.0, 5961.0], [700.0, 464.0], [100.0, 303.0], [200.0, 397.0], [800.0, 148.0], [400.0, 2555.0], [900.0, 24.0], [500.0, 2455.0], [1000.0, 3.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 3912.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 9364.0, "series": [{"data": [[0.0, 9364.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 3912.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 46.135293009232925, "minX": 1.7968428E12, "maxY": 50.0, "series": [{"data": [[1.7968428E12, 46.135293009232925], [1.79684286E12, 50.0], [1.79684292E12, 48.995077932731746]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684292E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 80.24242424242425, "minX": 1.0, "maxY": 640.086956521739, "series": [{"data": [[2.0, 349.0], [3.0, 352.0], [4.0, 359.0], [5.0, 361.0], [6.0, 364.0], [7.0, 333.0], [8.0, 260.2], [9.0, 289.52941176470586], [10.0, 121.73333333333335], [11.0, 126.86363636363639], [12.0, 94.94117647058823], [13.0, 80.24242424242425], [14.0, 111.60000000000002], [15.0, 146.23529411764707], [16.0, 149.6071428571428], [17.0, 142.16000000000003], [18.0, 177.2], [19.0, 145.2222222222222], [20.0, 146.74074074074076], [21.0, 168.26315789473688], [22.0, 211.45454545454547], [23.0, 199.49999999999997], [24.0, 159.86486486486484], [25.0, 156.33333333333334], [26.0, 196.33333333333334], [27.0, 313.7142857142857], [28.0, 275.4], [29.0, 273.73076923076917], [30.0, 221.2666666666667], [31.0, 200.21428571428575], [32.0, 239.75862068965515], [33.0, 221.8064516129032], [34.0, 233.24000000000004], [35.0, 319.11764705882354], [36.0, 343.32142857142856], [37.0, 266.7142857142857], [38.0, 260.3448275862069], [39.0, 274.31999999999994], [40.0, 324.12], [41.0, 342.05555555555554], [42.0, 426.86363636363626], [43.0, 403.33333333333337], [44.0, 313.1612903225806], [45.0, 297.49999999999994], [46.0, 305.2142857142857], [47.0, 334.8181818181818], [48.0, 586.875], [49.0, 640.086956521739], [50.0, 448.9871157139354], [1.0, 391.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.362835191322745, 433.06990057246156]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 3555.4166666666665, "minX": 1.7968428E12, "maxY": 921230.45, "series": [{"data": [[1.7968428E12, 724291.6333333333], [1.79684286E12, 921230.45], [1.79684292E12, 166369.31666666668]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968428E12, 15478.75], [1.79684286E12, 19687.5], [1.79684292E12, 3555.4166666666665]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684292E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 421.3668739400786, "minX": 1.7968428E12, "maxY": 443.62251851851806, "series": [{"data": [[1.7968428E12, 421.3668739400786], [1.79684286E12, 443.62251851851806], [1.79684292E12, 425.5865463494667]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684292E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 421.33597135858287, "minX": 1.7968428E12, "maxY": 443.6136296296299, "series": [{"data": [[1.7968428E12, 421.33597135858287], [1.79684286E12, 443.6136296296299], [1.79684292E12, 425.57916324856484]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684292E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968428E12, "maxY": 2.118074074074073, "series": [{"data": [[1.7968428E12, 2.0936498963632872], [1.79684286E12, 2.118074074074073], [1.79684292E12, 0.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684292E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 36.0, "minX": 1.7968428E12, "maxY": 1125.0, "series": [{"data": [[1.7968428E12, 1089.0], [1.79684286E12, 1125.0], [1.79684292E12, 643.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968428E12, 661.0], [1.79684286E12, 614.0], [1.79684292E12, 535.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968428E12, 848.9200000000001], [1.79684286E12, 761.0], [1.79684292E12, 612.8]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968428E12, 761.0], [1.79684286E12, 673.0], [1.79684292E12, 574.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968428E12, 36.0], [1.79684286E12, 265.0], [1.79684292E12, 301.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968428E12, 382.0], [1.79684286E12, 401.0], [1.79684292E12, 409.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684292E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 68.0, "minX": 30.0, "maxY": 732.5, "series": [{"data": [[30.0, 68.0], [60.0, 732.5], [61.0, 349.0], [63.0, 713.0], [67.0, 589.0], [68.0, 643.5], [71.0, 630.0], [77.0, 710.0], [79.0, 625.0], [81.0, 631.0], [87.0, 589.0], [86.0, 645.0], [91.0, 454.0], [89.0, 556.0], [90.0, 567.5], [88.0, 566.0], [93.0, 530.0], [99.0, 402.0], [96.0, 359.0], [97.0, 460.0], [101.0, 564.0], [102.0, 416.5], [103.0, 528.0], [100.0, 528.5], [107.0, 388.0], [105.0, 409.0], [109.0, 415.0], [111.0, 422.0], [110.0, 461.0], [112.0, 440.5], [113.0, 434.0], [114.0, 389.0], [115.0, 385.0], [118.0, 367.5], [119.0, 374.0], [117.0, 404.0], [116.0, 406.0], [122.0, 377.0], [123.0, 381.0], [120.0, 367.0], [127.0, 82.0], [124.0, 372.0], [126.0, 372.5], [125.0, 392.0], [131.0, 346.0], [128.0, 352.0], [130.0, 333.0], [133.0, 354.5], [134.0, 339.5], [135.0, 343.0], [132.0, 373.0], [142.0, 349.0], [143.0, 355.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 143.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 68.0, "minX": 30.0, "maxY": 732.0, "series": [{"data": [[30.0, 68.0], [60.0, 732.0], [61.0, 349.0], [63.0, 713.0], [67.0, 589.0], [68.0, 643.5], [71.0, 630.0], [77.0, 710.0], [79.0, 625.0], [81.0, 631.0], [87.0, 589.0], [86.0, 645.0], [91.0, 454.0], [89.0, 556.0], [90.0, 567.5], [88.0, 566.0], [93.0, 530.0], [99.0, 402.0], [96.0, 359.0], [97.0, 460.0], [101.0, 564.0], [102.0, 416.5], [103.0, 528.0], [100.0, 528.5], [107.0, 388.0], [105.0, 409.0], [109.0, 415.0], [111.0, 422.0], [110.0, 461.0], [112.0, 440.5], [113.0, 434.0], [114.0, 389.0], [115.0, 385.0], [118.0, 367.5], [119.0, 374.0], [117.0, 404.0], [116.0, 406.0], [122.0, 377.0], [123.0, 381.0], [120.0, 366.5], [127.0, 82.0], [124.0, 372.0], [126.0, 372.5], [125.0, 392.0], [131.0, 346.0], [128.0, 352.0], [130.0, 333.0], [133.0, 354.5], [134.0, 339.5], [135.0, 343.0], [132.0, 373.0], [142.0, 349.0], [143.0, 355.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 143.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 19.483333333333334, "minX": 1.7968428E12, "maxY": 112.5, "series": [{"data": [[1.7968428E12, 89.28333333333333], [1.79684286E12, 112.5], [1.79684292E12, 19.483333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684292E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 20.316666666666666, "minX": 1.7968428E12, "maxY": 112.5, "series": [{"data": [[1.7968428E12, 88.45], [1.79684286E12, 112.5], [1.79684292E12, 20.316666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79684292E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 20.316666666666666, "minX": 1.7968428E12, "maxY": 112.5, "series": [{"data": [[1.7968428E12, 88.45], [1.79684286E12, 112.5], [1.79684292E12, 20.316666666666666]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684292E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 20.316666666666666, "minX": 1.7968428E12, "maxY": 112.5, "series": [{"data": [[1.7968428E12, 88.45], [1.79684286E12, 112.5], [1.79684292E12, 20.316666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79684292E12, "title": "Total Transactions Per Second"}},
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

